using System.Collections.Generic;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// An append-only list whose <see cref="Add"/>, <see cref="Clear"/> and <see cref="ToArray"/> share
/// one lock, so a test that reads a double's collected items from another thread (a progress
/// callback on the timer thread, for example) while the stage is still running gets a consistent
/// prefix rather than a torn copy.
/// </summary>
/// <typeparam name="T">The element type.</typeparam>
internal sealed class SynchronizedList<T>
{
    private readonly object _sync = new object();
    private readonly List<T> _items = new List<T>();



    /// <summary>
    /// Appends <paramref name="item"/> under the lock.
    /// </summary>
    /// <param name="item">The item to append.</param>
    public void Add(T item)
    {
        lock (_sync)
        {
            _items.Add(item);
        }
    }



    /// <summary>
    /// Removes every item under the lock.
    /// </summary>
    public void Clear()
    {
        lock (_sync)
        {
            _items.Clear();
        }
    }



    /// <summary>
    /// Returns a point-in-time copy of the items, taken under the lock.
    /// </summary>
    /// <returns>A new array holding the items appended so far.</returns>
    public T[] ToArray()
    {
        lock (_sync)
        {
            return _items.ToArray();
        }
    }
}
