import { describe, expect, test } from 'bun:test';
import { bubbleSort, quickSort } from '../../lib/algorithms';

describe('lib/algorithms (SortingResult algorithms)', () => {
  describe('bubbleSort', () => {
    test('returns start and complete steps with valid complexity metadata', () => {
      const input = [5, 3, 8, 4, 2];
      const snapshot = [...input];
      const result = bubbleSort(input);

      expect(input).toEqual(snapshot); // does not mutate input
      expect(result.steps.length).toBeGreaterThanOrEqual(2);
      expect(result.steps[0].id).toBe('start');
      expect(result.steps[result.steps.length - 1].id).toBe('complete');
      expect(result.comparisons).toBe(10); // n*(n-1)/2 for n=5
      expect(result.swaps).toBeGreaterThan(0);
      expect(result.timeComplexity).toBe('O(n²)');
      expect(result.spaceComplexity).toBe('O(1)');
    });

    test('handles empty, single-element, already-sorted, and reverse-sorted arrays', () => {
      expect(bubbleSort([]).comparisons).toBe(0);
      expect(bubbleSort([]).swaps).toBe(0);

      expect(bubbleSort([42]).comparisons).toBe(0);
      expect(bubbleSort([42]).swaps).toBe(0);

      const sortedRes = bubbleSort([1, 2, 3, 4, 5]);
      expect(sortedRes.comparisons).toBe(10);
      expect(sortedRes.swaps).toBe(0);

      const revRes = bubbleSort([5, 4, 3, 2, 1]);
      expect(revRes.comparisons).toBe(10);
      expect(revRes.swaps).toBe(10);
    });
  });

  describe('quickSort', () => {
    test('returns start and complete steps with valid complexity metadata', () => {
      const input = [5, 3, 8, 4, 2];
      const snapshot = [...input];
      const result = quickSort(input);

      expect(input).toEqual(snapshot); // does not mutate input
      expect(result.steps.length).toBeGreaterThanOrEqual(2);
      expect(result.steps[0].id).toBe('start');
      expect(result.steps[result.steps.length - 1].id).toBe('complete');
      expect(result.comparisons).toBeGreaterThan(0);
      expect(result.swaps).toBeGreaterThan(0);
      expect(result.timeComplexity).toBe('O(n log n) average, O(n²) worst');
      expect(result.spaceComplexity).toBe('O(log n)');
    });

    test('handles empty, single-element, duplicates, and negative numbers', () => {
      expect(quickSort([]).comparisons).toBe(0);
      expect(quickSort([]).swaps).toBe(0);

      expect(quickSort([7]).comparisons).toBe(0);
      expect(quickSort([7]).swaps).toBe(0);

      const dupRes = quickSort([3, 1, 3, 2, 1]);
      expect(dupRes.comparisons).toBeGreaterThan(0);
      expect(dupRes.steps.some(s => s.id.startsWith('pivot-'))).toBe(true);

      const negRes = quickSort([-5, 0, -10, 7, 3]);
      expect(negRes.comparisons).toBeGreaterThan(0);
      expect(negRes.swaps).toBeGreaterThan(0);
    });
  });
});
