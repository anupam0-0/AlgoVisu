export type HeapType = "min" | "max"

export interface HeapStep {
  description: string
  heap: number[]
  highlightedIndices: number[]
  codeLine: number
}

export interface HeapOperationResult {
  heap: number[]
  steps: HeapStep[]
  extracted?: number | null
}

/** True if the pair (parentIdx, childIdx) satisfies the heap property. */
export function satisfiesHeapProperty(
  parentIdx: number,
  childIdx: number,
  arr: number[],
  heapType: HeapType
): boolean {
  if (childIdx < 0 || childIdx >= arr.length) return true
  if (heapType === "min") return arr[parentIdx] <= arr[childIdx]
  return arr[parentIdx] >= arr[childIdx]
}

/** For heapify-up: returns true when parent and child should be swapped. */
export function shouldSwapUp(
  parentIdx: number,
  childIdx: number,
  arr: number[],
  heapType: HeapType
): boolean {
  if (heapType === "min") return arr[parentIdx] > arr[childIdx]
  return arr[parentIdx] < arr[childIdx]
}

/** For heapify-down: pick the child (left/right) that should win the comparison. */
export function selectSwapChild(
  index: number,
  arr: number[],
  heapType: HeapType
): number {
  const left = 2 * index + 1
  const right = 2 * index + 2
  const n = arr.length
  if (left >= n) return -1
  if (right >= n) return left
  if (heapType === "min") {
    return arr[left] <= arr[right] ? left : right
  }
  return arr[left] >= arr[right] ? left : right
}

/** Checks whether the given array satisfies the min-heap or max-heap property. */
export function isValidHeap(arr: number[], heapType: HeapType): boolean {
  for (let i = 0; i < arr.length; i++) {
    const left = 2 * i + 1
    const right = 2 * i + 2
    if (left < arr.length && !satisfiesHeapProperty(i, left, arr, heapType)) {
      return false
    }
    if (right < arr.length && !satisfiesHeapProperty(i, right, arr, heapType)) {
      return false
    }
  }
  return true
}

/** Inserts a value into the heap and returns the updated heap and visualization steps. */
export function insertIntoHeap(
  heap: number[],
  value: number,
  heapType: HeapType
): HeapOperationResult {
  if (!Number.isFinite(value)) {
    return { heap: [...heap], steps: [] }
  }

  const arr = [...heap, value]
  const steps: HeapStep[] = [
    {
      description: `Inserted ${value} at index ${arr.length - 1}.`,
      heap: [...arr],
      highlightedIndices: [arr.length - 1],
      codeLine: 2,
    },
  ]

  let idx = arr.length - 1
  while (idx > 0) {
    const parent = Math.floor((idx - 1) / 2)

    steps.push({
      description: `Compare child index ${idx} (value ${arr[idx]}) with parent index ${parent} (value ${arr[parent]}).`,
      heap: [...arr],
      highlightedIndices: [idx, parent],
      codeLine: 7,
    })

    if (!shouldSwapUp(parent, idx, arr, heapType)) {
      steps.push({
        description: `Heap property satisfied. Stop heapify-up.`,
        heap: [...arr],
        highlightedIndices: [idx, parent],
        codeLine: 8,
      })
      break
    }

    const beforeParentVal = arr[parent]
    const beforeChildVal = arr[idx]
    ;[arr[parent], arr[idx]] = [arr[idx], arr[parent]]

    steps.push({
      description: `Swapped child (${beforeChildVal}) with parent (${beforeParentVal}).`,
      heap: [...arr],
      highlightedIndices: [parent, idx],
      codeLine: 9,
    })

    idx = parent
    steps.push({
      description: `Move up to index ${idx}.`,
      heap: [...arr],
      highlightedIndices: [idx],
      codeLine: 10,
    })
  }

  return { heap: arr, steps }
}

/** Extracts the root element from the heap and restores the heap property. */
export function extractHeapRoot(
  heap: number[],
  heapType: HeapType
): HeapOperationResult {
  if (heap.length === 0) {
    return {
      heap: [],
      steps: [
        {
          description: "Heap is empty. Nothing to extract.",
          heap: [],
          highlightedIndices: [],
          codeLine: 13,
        },
      ],
      extracted: null,
    }
  }

  const arr = [...heap]
  const root = arr[0]
  const last = arr.pop()!

  if (arr.length === 0) {
    return {
      heap: [],
      steps: [
        {
          description: `Extracted root ${root}. Heap is now empty.`,
          heap: [],
          highlightedIndices: [],
          codeLine: 17,
        },
      ],
      extracted: root,
    }
  }

  arr[0] = last
  const steps: HeapStep[] = [
    {
      description: `Replaced root (${root}) with last element (${last}).`,
      heap: [...arr],
      highlightedIndices: [0],
      codeLine: 15,
    },
  ]

  let idx = 0
  while (true) {
    const left = 2 * idx + 1
    const right = 2 * idx + 2
    const best = selectSwapChild(idx, arr, heapType)

    steps.push({
      description: `Check children of index ${idx} → left: ${left}, right: ${right}.`,
      heap: [...arr],
      highlightedIndices: [idx, left, right].filter(i => i < arr.length),
      codeLine: 21,
    })

    if (best === -1 || satisfiesHeapProperty(idx, best, arr, heapType)) {
      steps.push({
        description: `Heap property satisfied at index ${idx}. Stop heapify-down.`,
        heap: [...arr],
        highlightedIndices: [idx],
        codeLine: 24,
      })
      break
    }

    const beforeParentVal = arr[idx]
    const beforeChildVal = arr[best]
    ;[arr[idx], arr[best]] = [arr[best], arr[idx]]

    steps.push({
      description: `Swapped parent (${beforeParentVal}) with child (${beforeChildVal}) at index ${best}.`,
      heap: [...arr],
      highlightedIndices: [idx, best],
      codeLine: 25,
    })

    idx = best
  }

  steps.push({
    description: `Extracted root ${root}.`,
    heap: [...arr],
    highlightedIndices: [],
    codeLine: 17,
  })

  return { heap: arr, steps, extracted: root }
}

/** Builds a min-heap or max-heap from an arbitrary array using Floyd's O(n) algorithm. */
export function buildHeap(
  arr: number[],
  heapType: HeapType
): HeapOperationResult {
  if (arr.length === 0) {
    return { heap: [], steps: [] }
  }

  const a = [...arr]
  const steps: HeapStep[] = [
    {
      description: `Starting with array: [${arr.join(", ")}]`,
      heap: [...a],
      highlightedIndices: [],
      codeLine: 30,
    },
  ]

  const n = a.length
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    steps.push({
      description: `Heapify-down from index ${i} (value ${a[i]}).`,
      heap: [...a],
      highlightedIndices: [i],
      codeLine: 33,
    })

    let idx = i
    while (true) {
      const best = selectSwapChild(idx, a, heapType)
      if (best === -1 || satisfiesHeapProperty(idx, best, a, heapType)) break
      const beforeParentVal = a[idx]
      const beforeChildVal = a[best]
      ;[a[idx], a[best]] = [a[best], a[idx]]
      steps.push({
        description: `Swapped (${beforeParentVal}) with (${beforeChildVal}) during heapify.`,
        heap: [...a],
        highlightedIndices: [idx, best],
        codeLine: 25,
      })
      idx = best
    }
  }

  return { heap: a, steps }
}
