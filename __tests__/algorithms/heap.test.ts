import { describe, expect, test } from 'bun:test';
import {
  buildHeap,
  extractHeapRoot,
  insertIntoHeap,
  isValidHeap,
  satisfiesHeapProperty,
  selectSwapChild,
  shouldSwapUp,
} from '../../lib/algorithms/heap';

describe('Heap Algorithms (Min-Heap & Max-Heap)', () => {
  describe('Min-Heap', () => {
    test('insertIntoHeap maintains min-heap property across multiple insertions', () => {
      let heap: number[] = [];
      for (const val of [10, 4, 15, 20, 0, 8, -3, 4]) {
        const res = insertIntoHeap(heap, val, 'min');
        heap = res.heap;
        expect(isValidHeap(heap, 'min')).toBe(true);
        expect(res.steps.length).toBeGreaterThan(0);
        expect(res.steps[res.steps.length - 1].heap).toEqual(heap);
      }
      expect(heap[0]).toBe(-3);
    });

    test('extractHeapRoot extracts elements in ascending order', () => {
      const input = [12, 3, 17, 8, 34, 25, 1, 8, -5];
      let { heap } = buildHeap(input, 'min');
      expect(isValidHeap(heap, 'min')).toBe(true);

      const extracted: number[] = [];
      while (heap.length > 0) {
        const res = extractHeapRoot(heap, 'min');
        extracted.push(res.extracted!);
        heap = res.heap;
        expect(isValidHeap(heap, 'min')).toBe(true);
      }

      expect(extracted).toEqual([-5, 1, 3, 8, 8, 12, 17, 25, 34]);
    });

    test('buildHeap produces valid min-heap from unsorted array', () => {
      const input = [4, 10, 3, 5, 1, 2, 8];
      const { heap, steps } = buildHeap(input, 'min');
      expect(isValidHeap(heap, 'min')).toBe(true);
      expect(heap[0]).toBe(1);
      expect(heap.sort((a, b) => a - b)).toEqual([...input].sort((a, b) => a - b));
      expect(steps[0].codeLine).toBe(30);
    });
  });

  describe('Max-Heap', () => {
    test('insertIntoHeap maintains max-heap property across multiple insertions', () => {
      let heap: number[] = [];
      for (const val of [10, 4, 15, 20, 0, 8, 25, 15]) {
        const res = insertIntoHeap(heap, val, 'max');
        heap = res.heap;
        expect(isValidHeap(heap, 'max')).toBe(true);
        expect(res.steps.length).toBeGreaterThan(0);
        expect(res.steps[res.steps.length - 1].heap).toEqual(heap);
      }
      expect(heap[0]).toBe(25);
    });

    test('extractHeapRoot extracts elements in descending order', () => {
      const input = [12, 3, 17, 8, 34, 25, 1, 8, -5];
      let { heap } = buildHeap(input, 'max');
      expect(isValidHeap(heap, 'max')).toBe(true);

      const extracted: number[] = [];
      while (heap.length > 0) {
        const res = extractHeapRoot(heap, 'max');
        extracted.push(res.extracted!);
        heap = res.heap;
        expect(isValidHeap(heap, 'max')).toBe(true);
      }

      expect(extracted).toEqual([34, 25, 17, 12, 8, 8, 3, 1, -5]);
    });

    test('buildHeap produces valid max-heap from unsorted array', () => {
      const input = [4, 10, 3, 5, 1, 2, 8];
      const { heap } = buildHeap(input, 'max');
      expect(isValidHeap(heap, 'max')).toBe(true);
      expect(heap[0]).toBe(10);
      expect([...heap].sort((a, b) => a - b)).toEqual([...input].sort((a, b) => a - b));
    });
  });

  describe('Switching between Min-Heap and Max-Heap', () => {
    test('rebuilding a min-heap as max-heap and vice versa preserves elements and satisfies new property', () => {
      const initial = [5, 1, 9, 3, 7, 2];
      const minRes = buildHeap(initial, 'min');
      expect(isValidHeap(minRes.heap, 'min')).toBe(true);
      expect(minRes.heap[0]).toBe(1);

      const maxRes = buildHeap(minRes.heap, 'max');
      expect(isValidHeap(maxRes.heap, 'max')).toBe(true);
      expect(maxRes.heap[0]).toBe(9);

      const backToMin = buildHeap(maxRes.heap, 'min');
      expect(isValidHeap(backToMin.heap, 'min')).toBe(true);
      expect(backToMin.heap[0]).toBe(1);
    });
  });

  describe('Edge Cases & Helpers', () => {
    test('extractHeapRoot on empty heap returns null and empty heap', () => {
      const res = extractHeapRoot([], 'min');
      expect(res.heap).toEqual([]);
      expect(res.extracted).toBeNull();
      expect(res.steps[0].codeLine).toBe(13);
    });

    test('extractHeapRoot on single-element heap empties it', () => {
      const res = extractHeapRoot([42], 'max');
      expect(res.heap).toEqual([]);
      expect(res.extracted).toBe(42);
      expect(res.steps[0].codeLine).toBe(17);
    });

    test('buildHeap on empty array returns empty heap', () => {
      const res = buildHeap([], 'min');
      expect(res.heap).toEqual([]);
      expect(res.steps).toEqual([]);
    });

    test('insertIntoHeap ignores NaN and Infinity', () => {
      const nanRes = insertIntoHeap([1, 2], NaN, 'min');
      expect(nanRes.heap).toEqual([1, 2]);
      expect(nanRes.steps).toEqual([]);

      const infRes = insertIntoHeap([1, 2], Infinity, 'max');
      expect(infRes.heap).toEqual([1, 2]);
      expect(infRes.steps).toEqual([]);
    });

    test('helper functions behave accurately', () => {
      expect(satisfiesHeapProperty(0, 1, [1, 5], 'min')).toBe(true);
      expect(satisfiesHeapProperty(0, 1, [5, 1], 'min')).toBe(false);
      expect(satisfiesHeapProperty(0, 1, [5, 1], 'max')).toBe(true);
      expect(satisfiesHeapProperty(0, 10, [5, 1], 'min')).toBe(true);

      expect(shouldSwapUp(0, 1, [5, 1], 'min')).toBe(true);
      expect(shouldSwapUp(0, 1, [1, 5], 'max')).toBe(true);

      expect(selectSwapChild(0, [10], 'min')).toBe(-1);
      expect(selectSwapChild(0, [10, 5], 'min')).toBe(1);
      expect(selectSwapChild(0, [10, 5, 3], 'min')).toBe(2);
      expect(selectSwapChild(0, [10, 5, 15], 'max')).toBe(2);
    });
  });
});
