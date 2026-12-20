using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit.Xunit.Tests.Unit;

/// <summary>
/// Runs the transform contract against a transformer that changes its items, through
/// <c>CreateSourceItems</c> (#1442): the source is 1..5 and the expected output is the doubled values.
/// </summary>
public class NonIdentityTransformerAsyncContractTests
    : TransformAsyncContractTests<NonIdentityTransformerAsyncContractTests.DoublingTransformer, int>
{
    protected override DoublingTransformer CreateSut(int itemCount) => new();

    protected override IReadOnlyList<int> CreateSourceItems() =>
        Enumerable.Range(1, 5).ToList();

    protected override IReadOnlyList<int> CreateExpectedItems() =>
        Enumerable.Range(1, 5).Select(x => x * 2).ToList();



    /// <summary>Doubles every item.</summary>
    public sealed class DoublingTransformer : ITransformAsync<int, int>
    {
        public async IAsyncEnumerable<int> TransformAsync(IAsyncEnumerable<int> items)
        {
            await foreach (var item in items.ConfigureAwait(false))
            {
                yield return item * 2;
            }
        }
    }
}
