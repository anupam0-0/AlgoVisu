
import { describe, expect, test } from 'bun:test';
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort, SortElement } from '../../lib/algorithms/sorting';

describe('Sorting Algorithms', () => {
    const createArray = (values: number[]): SortElement[] => {
        return values.map((v, i) => ({ value: v, id: i }));
    };

    const verifySorted = (arr: SortElement[]) => {
        for (let i = 0; i < arr.length - 1; i++) {
            expect(arr[i].value).toBeLessThanOrEqual(arr[i + 1].value);
        }
    };

    test('Bubble Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = bubbleSort(input);
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
        expect(finalState.length).toBe(5);
    });

    test('Selection Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = selectionSort(input);
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
    });

    test('Insertion Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = insertionSort(input);
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
    });

    test('Merge Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = mergeSort(input);
        // Merge sort might replace objects, but value order should be correct
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
    });

    test('Quick Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = quickSort(input);
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
    });

    test('Heap Sort sorts correctly', () => {
        const input = createArray([5, 3, 8, 4, 2]);
        const steps = heapSort(input);
        const finalState = steps[steps.length - 1].array;
        verifySorted(finalState);
    });

    test('All sorting algorithms handle already sorted arrays', () => {
        const input = createArray([1, 2, 3, 4, 5]);
        for (const sortFn of [bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort]) {
            const steps = sortFn(input);
            const finalState = steps[steps.length - 1].array;
            verifySorted(finalState);
            expect(finalState.map(e => e.value)).toEqual([1, 2, 3, 4, 5]);
        }
    });

    test('All sorting algorithms handle reverse sorted arrays', () => {
        const input = createArray([5, 4, 3, 2, 1]);
        for (const sortFn of [bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort]) {
            const steps = sortFn(input);
            const finalState = steps[steps.length - 1].array;
            verifySorted(finalState);
            expect(finalState.map(e => e.value)).toEqual([1, 2, 3, 4, 5]);
        }
    });

    test('All sorting algorithms handle empty arrays safely', () => {
        for (const sortFn of [bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort]) {
            const steps = sortFn([]);
            expect(steps.length).toBeGreaterThan(0);
            expect(steps[steps.length - 1].array).toEqual([]);
        }
    });

    test('All sorting algorithms handle single-element, duplicate, and negative values', () => {
        const cases = [[42], [3, 1, 2, 3, 1], [-5, 0, -10, 7, 3]];
        for (const values of cases) {
            for (const sortFn of [bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort]) {
                const steps = sortFn(createArray(values));
                const finalState = steps[steps.length - 1].array;
                verifySorted(finalState);
                expect(finalState.map(e => e.value)).toEqual([...values].sort((a, b) => a - b));
            }
        }
    });
});
