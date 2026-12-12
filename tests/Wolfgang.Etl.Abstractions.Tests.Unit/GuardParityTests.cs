using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions.Tests.Unit.BaseClassTests;
using Wolfgang.Etl.Abstractions.Tests.Unit.Models;
using Xunit;

namespace Wolfgang.Etl.Abstractions.Tests.Unit;

/// <summary>
/// The argument guards must throw the same exception on every target framework: on .NET 6.0+ /
/// .NET 8.0+ the runtime's <c>ThrowIfNull</c> / <c>ThrowIfLessThan</c>, elsewhere the internal
/// polyfills. These tests pin <c>ParamName</c>, <c>ActualValue</c> and the message format so a
/// divergence on any target slot fails.
/// </summary>
public class GuardParityTests
{
    private sealed class GuardExtractor : ExtractorBase<int, EtlProgress>
    {
        protected override async IAsyncEnumerable<int> ExtractWorkerAsync([EnumeratorCancellation] CancellationToken token)
        {
            await Task.CompletedTask.ConfigureAwait(false);
            yield break;
        }

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }

    private sealed class GuardLoader : LoaderBase<int, EtlProgress>
    {
        protected override Task LoadWorkerAsync(IAsyncEnumerable<int> items, CancellationToken token) => Task.CompletedTask;

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }

    private sealed class GuardTransformer : TransformerBase<int, int, EtlProgress>
    {
        protected override async IAsyncEnumerable<int> TransformWorkerAsync(IAsyncEnumerable<int> items, [EnumeratorCancellation] CancellationToken token)
        {
            await Task.CompletedTask.ConfigureAwait(false);
            yield break;
        }

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }

    /// <summary>
    /// The runtime formats the values in its message with the current culture; the expectation must too.
    /// </summary>
    private static string ExpectedMessagePrefix(int actual, int floor) =>
        string.Format(CultureInfo.CurrentCulture, "value ('{0}') must be greater than or equal to '{1}'.", actual, floor);



    public static TheoryData<Func<object>, int, int> OutOfRangeGuards => new()
    {
        { () => new ExtractorOptions { ReportingInterval = 0 }, 0, 1 },
        { () => new ExtractorOptions { MaximumItemCount = 0 }, 0, 1 },
        { () => new ExtractorOptions { SkipItemCount = -1 }, -1, 0 },
        { () => new LoaderOptions { ReportingInterval = 0 }, 0, 1 },
        { () => new LoaderOptions { MaximumItemCount = 0 }, 0, 1 },
        { () => new LoaderOptions { SkipItemCount = -1 }, -1, 0 },
        { () => new TransformerOptions { ReportingInterval = 0 }, 0, 1 },
        { () => new TransformerOptions { MaximumItemCount = 0 }, 0, 1 },
        { () => new TransformerOptions { SkipItemCount = -1 }, -1, 0 },
    };



    [Theory]
    [MemberData(nameof(OutOfRangeGuards))]
    public void Range_guard_when_value_is_below_the_floor_throws_with_ParamName_ActualValue_and_the_runtime_message(Func<object> construct, int actual, int floor)
    {
        var ex = Assert.Throws<ArgumentOutOfRangeException>(construct);

        Assert.Equal("value", ex.ParamName);
        Assert.Equal(actual, ex.ActualValue);
        Assert.StartsWith
        (
            ExpectedMessagePrefix(actual, floor),
            ex.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void GuardExtractor_ReportingInterval_init_when_value_is_below_the_floor_throws_with_ParamName_ActualValue_and_the_runtime_message()
    {
#pragma warning disable CS0618 // deliberately exercises the deprecated setter's guard until the setter is removed (2026-12-15)
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new GuardExtractor { ReportingInterval = 0 });
#pragma warning restore CS0618

        Assert.Equal("value", ex.ParamName);
        Assert.Equal(0, ex.ActualValue);
        Assert.StartsWith(ExpectedMessagePrefix(0, 1), ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void GuardLoader_MaximumItemCount_init_when_value_is_below_the_floor_throws_with_ParamName_ActualValue_and_the_runtime_message()
    {
#pragma warning disable CS0618 // deliberately exercises the deprecated setter's guard until the setter is removed (2026-12-15)
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new GuardLoader { MaximumItemCount = 0 });
#pragma warning restore CS0618

        Assert.Equal("value", ex.ParamName);
        Assert.Equal(0, ex.ActualValue);
        Assert.StartsWith(ExpectedMessagePrefix(0, 1), ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void GuardTransformer_SkipItemCount_init_when_value_is_below_the_floor_throws_with_ParamName_ActualValue_and_the_runtime_message()
    {
#pragma warning disable CS0618 // deliberately exercises the deprecated setter's guard until the setter is removed (2026-12-15)
        var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new GuardTransformer { SkipItemCount = -1 });
#pragma warning restore CS0618

        Assert.Equal("value", ex.ParamName);
        Assert.Equal(-1, ex.ActualValue);
        Assert.StartsWith(ExpectedMessagePrefix(-1, 0), ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void Range_guard_when_the_current_culture_has_a_different_negative_sign_formats_the_message_with_that_culture()
    {
        var culture = (CultureInfo)CultureInfo.InvariantCulture.Clone();
        culture.NumberFormat.NegativeSign = "−";
        var original = CultureInfo.CurrentCulture;
        CultureInfo.CurrentCulture = culture;
        try
        {
            var ex = Assert.Throws<ArgumentOutOfRangeException>(() => new ExtractorOptions { SkipItemCount = -1 });

            Assert.StartsWith("value ('−1') must be greater than or equal to '0'.", ex.Message, StringComparison.Ordinal);
        }
        finally
        {
            CultureInfo.CurrentCulture = original;
        }
    }



    [Fact]
    public void ExtractAsync_when_progress_is_null_throws_ArgumentNullException_naming_progress()
    {
        using var sut = new GuardExtractor();

        var ex = ThrowsArgumentNull(sut, static s => s.ExtractAsync(null!));

        Assert.Equal("progress", ex.ParamName);
    }



    [Fact]
    public async Task LoadAsync_when_items_is_null_throws_ArgumentNullException_naming_items()
    {
        using var sut = new GuardLoader();

        var ex = await Assert.ThrowsAsync<ArgumentNullException>(() => sut.LoadAsync(null!));

        Assert.Equal("items", ex.ParamName);
    }



    [Fact]
    public async Task LoadAsync_when_progress_is_null_throws_ArgumentNullException_naming_progress()
    {
        using var sut = new GuardLoader();

        var ex = await Assert.ThrowsAsync<ArgumentNullException>(() => sut.LoadAsync(AsyncEnumerable.Empty<int>(), null!));

        Assert.Equal("progress", ex.ParamName);
    }



    [Fact]
    public void TransformAsync_when_items_is_null_throws_ArgumentNullException_naming_items()
    {
        using var sut = new GuardTransformer();

        var ex = ThrowsArgumentNull(sut, static s => s.TransformAsync(null!));

        Assert.Equal("items", ex.ParamName);
    }



    [Fact]
    public async Task GuardExtractor_ExtractAsync_when_run_produces_no_items_and_a_final_report_of_zero()
    {
        using var sut = new GuardExtractor();

        var run = await StageRunner.ExtractAsync(sut);

        Assert.Empty(run.Items);
        Assert.Equal(0, Assert.Single(run.Reports).CurrentItemCount);
    }



    [Fact]
    public async Task GuardLoader_LoadAsync_when_run_produces_no_items_and_a_final_report_of_zero()
    {
        using var sut = new GuardLoader();

        var run = await StageRunner.LoadAsync(sut, AsyncEnumerable.Empty<int>());

        Assert.Empty(run.Items);
        Assert.Equal(0, Assert.Single(run.Reports).CurrentItemCount);
    }



    [Fact]
    public async Task GuardTransformer_TransformAsync_when_run_produces_no_items_and_a_final_report_of_zero()
    {
        using var sut = new GuardTransformer();

        var run = await StageRunner.TransformAsync(sut, AsyncEnumerable.Empty<int>());

        Assert.Empty(run.Items);
        Assert.Equal(0, Assert.Single(run.Reports).CurrentItemCount);
    }



    /// <summary>
    /// Runs <paramref name="call"/> on <paramref name="sut"/> and returns the <see cref="ArgumentNullException"/>
    /// it throws. The stage is passed in rather than captured, so no lambda closes over a <c>using</c> variable.
    /// </summary>
    private static ArgumentNullException ThrowsArgumentNull<TStage>(TStage sut, Func<TStage, object> call) =>
        Assert.Throws<ArgumentNullException>(() => call(sut));
}
