export function moveItem<T>(
  items: readonly T[],
  index: number,
  direction: -1 | 1,
): T[] {
  const target = index + direction
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) {
    return [...items]
  }

  const copy = [...items]
  const [item] = copy.splice(index, 1)
  if (item === undefined) return [...items]
  copy.splice(target, 0, item)
  return copy
}
