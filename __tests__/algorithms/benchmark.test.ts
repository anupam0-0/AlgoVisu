import { describe, expect, test } from 'bun:test';
import { BenchmarkStats, runBenchmarkAsync } from '../../lib/algorithms/benchmark';

const BENCHMARK_ALGOS = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'] as const;

describe('Benchmark Algorithms (runBenchmarkAsync)', () => {
  test.each(BENCHMARK_ALGOS)('%s sort completes with progress=1 and does not mutate input', async (algo) => {
    const input = [9, 3, 7, 1, 8, 2, 5, 4, 6];
    const snapshot = [...input];
    const progressUpdates: BenchmarkStats[] = [];

    const stats = await runBenchmarkAsync(algo, input, (s) => progressUpdates.push(s));

    expect(input).toEqual(snapshot);
    expect(stats.progress).toBe(1);
    expect(stats.timeMs).toBeGreaterThanOrEqual(0);
    expect(stats.comparisons).toBeGreaterThan(0);
    expect(stats.swaps).toBeGreaterThan(0);
    expect(progressUpdates.length).toBeGreaterThanOrEqual(1);
    expect(progressUpdates[progressUpdates.length - 1]).toEqual(stats);
  });

  test.each(BENCHMARK_ALGOS)('%s sort handles empty and single-element arrays', async (algo) => {
    const emptyStats = await runBenchmarkAsync(algo, [], () => {});
    expect(emptyStats.progress).toBe(1);
    expect(emptyStats.comparisons).toBe(0);
    expect(emptyStats.swaps).toBe(0);

    const singleStats = await runBenchmarkAsync(algo, [42], () => {});
    expect(singleStats.progress).toBe(1);
    expect(singleStats.comparisons).toBe(0);
    expect(singleStats.swaps).toBe(0);
  });

  test('bubble and insertion sort take advantage of already-sorted input', async () => {
    const sorted = [1, 2, 3, 4, 5, 6, 7, 8];

    const bubbleStats = await runBenchmarkAsync('bubble', sorted, () => {});
    expect(bubbleStats.comparisons).toBe(7);
    expect(bubbleStats.swaps).toBe(0);

    const insertionStats = await runBenchmarkAsync('insertion', sorted, () => {});
    expect(insertionStats.comparisons).toBe(7);
    expect(insertionStats.swaps).toBe(0);
  });

  test('handles unknown algorithm name gracefully', async () => {
    const stats = await runBenchmarkAsync('unknown-algo', [3, 1, 2], () => {});
    expect(stats.progress).toBe(1);
    expect(stats.comparisons).toBe(0);
    expect(stats.swaps).toBe(0);
  });

  test('yields progress updates on larger arrays (>20,000 operations)', async () => {
    // 250 reverse-sorted elements => ~31,125 comparisons in bubble sort, triggering checkYield
    const largeReverse = Array.from({ length: 250 }, (_, i) => 250 - i);
    const updates: BenchmarkStats[] = [];

    const stats = await runBenchmarkAsync('bubble', largeReverse, (s) => updates.push(s));

    expect(stats.progress).toBe(1);
    expect(stats.comparisons).toBe((250 * 249) / 2);
    expect(updates.length).toBeGreaterThan(1);
    expect(updates[0].progress).toBeLessThan(1);
  });
});
