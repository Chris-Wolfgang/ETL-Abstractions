using System.Collections.Generic;

namespace Wolfgang.Etl.TestKit.Xunit;

/// <summary>
/// Builds the sources the "stops reading" contract tests count pulls from.
/// </summary>
internal static class ContractSources
{
    /// <summary>
    /// The smallest source the "stops reading" tests use. Their bound is at most 4 upstream reads, so a
    /// source of 4 or fewer items could never fail them (#1440); 8 leaves a clear margin.
    /// </summary>
    internal const int StopReadingSourceLength = 8;



    /// <summary>
    /// Returns <paramref name="items"/> repeated in order until there are at least
    /// <paramref name="minimumCount"/> of them, so a pull-count bound can fail however short the
    /// derived class's fixture is. An empty list stays empty.
    /// </summary>
    /// <typeparam name="T">The item type.</typeparam>
    /// <param name="items">The fixture items to repeat.</param>
    /// <param name="minimumCount">The least number of items to return.</param>
    /// <returns>At least <paramref name="minimumCount"/> items, or none when <paramref name="items"/> is empty.</returns>
    internal static IReadOnlyList<T> AtLeast<T>(IReadOnlyList<T> items, int minimumCount)
    {
        var result = new List<T>(items);

        while (items.Count > 0 && result.Count < minimumCount)
        {
            result.AddRange(items);
        }

        return result;
    }
}
