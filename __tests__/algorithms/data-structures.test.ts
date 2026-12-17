import { describe, expect, test } from 'bun:test';
import { BinarySearchTree, Queue, Stack, TreeNode } from '../../lib/data-structures';

describe('Data Structures', () => {
  describe('BinarySearchTree', () => {
    test('inserts values, maintains BST ordering, and returns insertion paths', () => {
      const bst = new BinarySearchTree();
      expect(bst.inorderTraversal()).toEqual([]);

      const rootPath = bst.insert(10);
      expect(rootPath).toHaveLength(1);
      expect(rootPath[0]).toBeInstanceOf(TreeNode);
      expect(rootPath[0].value).toBe(10);

      const leftPath = bst.insert(5);
      expect(leftPath.map(n => n.value)).toEqual([10, 5]);

      const rightPath = bst.insert(15);
      expect(rightPath.map(n => n.value)).toEqual([10, 15]);

      const deepPath = bst.insert(7);
      expect(deepPath.map(n => n.value)).toEqual([10, 5, 7]);

      bst.insert(3);
      bst.insert(12);
      bst.insert(20);

      expect(bst.inorderTraversal()).toEqual([3, 5, 7, 10, 12, 15, 20]);
    });

    test('search returns path to found node or traversal path when not found', () => {
      const bst = new BinarySearchTree();
      expect(bst.search(10)).toEqual([]);

      for (const v of [10, 5, 15, 3, 7]) {
        bst.insert(v);
      }

      const foundPath = bst.search(7);
      expect(foundPath.map(n => n.value)).toEqual([10, 5, 7]);

      const missingPath = bst.search(6);
      expect(missingPath.map(n => n.value)).toEqual([10, 5, 7]);
    });

    test('handles duplicate values by placing them in right subtree', () => {
      const bst = new BinarySearchTree();
      bst.insert(10);
      bst.insert(10);
      expect(bst.inorderTraversal()).toEqual([10, 10]);
      expect(bst.root?.right?.value).toBe(10);
    });
  });

  describe('Stack', () => {
    test('follows LIFO order and tracks size/empty state', () => {
      const stack = new Stack<number>();
      expect(stack.isEmpty()).toBe(true);
      expect(stack.size()).toBe(0);
      expect(stack.peek()).toBeUndefined();
      expect(stack.pop()).toBeUndefined();

      stack.push(1);
      stack.push(2);
      stack.push(3);

      expect(stack.isEmpty()).toBe(false);
      expect(stack.size()).toBe(3);
      expect(stack.peek()).toBe(3);
      expect(stack.toArray()).toEqual([1, 2, 3]);

      expect(stack.pop()).toBe(3);
      expect(stack.pop()).toBe(2);
      expect(stack.peek()).toBe(1);
      expect(stack.pop()).toBe(1);
      expect(stack.isEmpty()).toBe(true);
    });
  });

  describe('Queue', () => {
    test('follows FIFO order and tracks size/empty state', () => {
      const queue = new Queue<string>();
      expect(queue.isEmpty()).toBe(true);
      expect(queue.size()).toBe(0);
      expect(queue.front()).toBeUndefined();
      expect(queue.dequeue()).toBeUndefined();

      queue.enqueue('a');
      queue.enqueue('b');
      queue.enqueue('c');

      expect(queue.isEmpty()).toBe(false);
      expect(queue.size()).toBe(3);
      expect(queue.front()).toBe('a');
      expect(queue.toArray()).toEqual(['a', 'b', 'c']);

      expect(queue.dequeue()).toBe('a');
      expect(queue.dequeue()).toBe('b');
      expect(queue.front()).toBe('c');
      expect(queue.dequeue()).toBe('c');
      expect(queue.isEmpty()).toBe(true);
    });
  });
});
