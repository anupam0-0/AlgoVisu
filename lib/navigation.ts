export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type CategoryId =
  | "overview"
  | "linear"
  | "non-linear"
  | "algorithms"
  | "applications";

export interface NavItem {
  id: string;
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  difficulty?: Difficulty;
  topics?: string[];
  category: CategoryId;
  relatedTo?: string[];
}

export interface NavSection {
  id: CategoryId;
  heading: string;
  subtitle: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    id: "overview",
    heading: "Overview",
    subtitle: "Explore all interactive modules",
    items: [
      {
        id: "all",
        title: "All Visualizers",
        shortTitle: "All Visualizers",
        href: "/visualizers",
        description: "Browse all data structures, algorithms, and real-world applications",
        category: "overview",
      },
    ],
  },
  {
    id: "linear",
    heading: "Linear Data Structures",
    subtitle: "Sequential & indexed collections",
    items: [
      {
        id: "array",
        title: "Array Visualizer",
        shortTitle: "Array",
        href: "/visualizers/array",
        description: "Interactive array operations, linear search, and binary search",
        difficulty: "Beginner",
        topics: ["Arrays", "Linear Search", "Binary Search"],
        category: "linear",
      },
      {
        id: "stack",
        title: "Stack Visualizer",
        shortTitle: "Stack",
        href: "/visualizers/stack",
        description: "LIFO operations with push, pop, peek, and stack variants",
        difficulty: "Beginner",
        topics: ["Stack", "LIFO", "Bounded", "Min-Stack"],
        category: "linear",
      },
      {
        id: "queue",
        title: "Queue Visualizer",
        shortTitle: "Queue",
        href: "/visualizers/queue",
        description: "FIFO operations, circular queues, and deque variants",
        difficulty: "Beginner",
        topics: ["Queue", "FIFO", "Circular Queue"],
        category: "linear",
      },
      {
        id: "linked-list",
        title: "Linked List Visualizer",
        shortTitle: "Linked List",
        href: "/visualizers/linked-list",
        description: "Singly, doubly, and circular linked list pointer manipulation",
        difficulty: "Intermediate",
        topics: ["Singly", "Doubly", "Circular"],
        category: "linear",
      },
      {
        id: "hash-table",
        title: "Hash Table Visualizer",
        shortTitle: "Hash Table",
        href: "/visualizers/hash-table",
        description: "Key-value hashing, chaining, and open addressing collisions",
        difficulty: "Intermediate",
        topics: ["Hashing", "Chaining", "Open Addressing"],
        category: "linear",
      },
    ],
  },
  {
    id: "non-linear",
    heading: "Non-Linear Data Structures",
    subtitle: "Trees, heaps, tries & graphs",
    items: [
      {
        id: "tree",
        title: "Tree & BST Visualizer",
        shortTitle: "Tree / BST",
        href: "/visualizers/tree",
        description: "Binary trees, Binary Search Trees, and level/DFS traversals",
        difficulty: "Intermediate",
        topics: ["Binary Tree", "BST", "Traversals"],
        category: "non-linear",
      },
      {
        id: "avl",
        title: "AVL Tree Visualizer",
        shortTitle: "AVL Tree",
        href: "/visualizers/avl",
        description: "Self-balancing BSTs with LL, RR, LR, and RL rotations",
        difficulty: "Advanced",
        topics: ["AVL", "Rotations", "Balance Factor"],
        category: "non-linear",
      },
      {
        id: "heap",
        title: "Heap Visualizer",
        shortTitle: "Heap",
        href: "/visualizers/heap",
        description: "Min-heaps, max-heaps, heapify, and priority queues",
        difficulty: "Intermediate",
        topics: ["Min-Heap", "Max-Heap", "Heapify"],
        category: "non-linear",
      },
      {
        id: "trie",
        title: "Trie Visualizer",
        shortTitle: "Trie",
        href: "/visualizers/trie",
        description: "Prefix trees for autocomplete, spell checking, and routing",
        difficulty: "Intermediate",
        topics: ["Trie", "Prefix Search", "Autocomplete"],
        category: "non-linear",
      },
      {
        id: "graph",
        title: "Graph Visualizer",
        shortTitle: "Graph",
        href: "/visualizers/graph",
        description: "BFS, DFS, shortest paths, and directed/undirected graphs",
        difficulty: "Advanced",
        topics: ["BFS", "DFS", "Shortest Path"],
        category: "non-linear",
      },
      {
        id: "mst",
        title: "Minimum Spanning Tree",
        shortTitle: "MST",
        href: "/visualizers/mst",
        description: "Kruskal's and Prim's algorithms on weighted graphs",
        difficulty: "Advanced",
        topics: ["Kruskal", "Prim", "Union-Find"],
        category: "non-linear",
      },
    ],
  },
  {
    id: "algorithms",
    heading: "Algorithms & Problem Solving",
    subtitle: "Sorting, pathfinding & classic patterns",
    items: [
      {
        id: "sorting",
        title: "Sorting Algorithms",
        shortTitle: "Sorting",
        href: "/visualizers/sorting",
        description: "Step-by-step Bubble, Selection, Insertion, Merge, Quick & Heap Sort",
        difficulty: "Intermediate",
        topics: ["Quick Sort", "Merge Sort", "Bubble Sort"],
        category: "algorithms",
      },
      {
        id: "sorting-race",
        title: "Sorting Race",
        shortTitle: "Sorting Race",
        href: "/visualizers/sorting-race",
        description: "Compare multiple sorting algorithms racing side-by-side",
        difficulty: "Intermediate",
        topics: ["Comparison", "Benchmarks", "Speed"],
        category: "algorithms",
      },
      {
        id: "pathfinding",
        title: "Pathfinding Visualizer",
        shortTitle: "Pathfinding",
        href: "/visualizers/pathfinding",
        description: "A*, Dijkstra, and BFS on an interactive grid with walls",
        difficulty: "Advanced",
        topics: ["A* Search", "Dijkstra", "BFS"],
        category: "algorithms",
      },
      {
        id: "n-queens",
        title: "N-Queens Visualizer",
        shortTitle: "N-Queens",
        href: "/visualizers/n-queens",
        description: "Backtracking search visualized on a dynamic chessboard",
        difficulty: "Advanced",
        topics: ["Backtracking", "Recursion", "Constraints"],
        category: "algorithms",
      },
      {
        id: "lru-cache",
        title: "LRU Cache Visualizer",
        shortTitle: "LRU Cache",
        href: "/visualizers/lru-cache",
        description: "O(1) cache eviction combining a Hash Map & Doubly Linked List",
        difficulty: "Intermediate",
        topics: ["Caching", "Hash Map", "Doubly Linked List"],
        category: "algorithms",
      },
    ],
  },
  {
    id: "applications",
    heading: "Real-World Applications",
    subtitle: "Data structures in production systems",
    items: [
      {
        id: "navigation-system",
        title: "Navigation System",
        shortTitle: "Navigation System",
        href: "/visualizers/navigation-system",
        description: "GPS routing & traffic-aware shortest paths using Dijkstra & BFS",
        difficulty: "Intermediate",
        topics: ["GPS Routing", "Dijkstra", "Traffic"],
        category: "applications",
        relatedTo: ["graph"],
      },
      {
        id: "sna",
        title: "Social Network Analysis",
        shortTitle: "Social Network",
        href: "/visualizers/sna",
        description: "Degrees of separation, mutual friends, and influencer detection",
        difficulty: "Intermediate",
        topics: ["BFS", "Centrality", "Communities"],
        category: "applications",
        relatedTo: ["graph"],
      },
      {
        id: "music-playlist",
        title: "Music Playlist",
        shortTitle: "Music Playlist",
        href: "/visualizers/music-playlist",
        description: "Next/previous track navigation with doubly linked lists",
        difficulty: "Beginner",
        topics: ["Doubly Linked List", "Playback"],
        category: "applications",
        relatedTo: ["linked-list"],
      },
      {
        id: "print-queue",
        title: "Print Job Queue",
        shortTitle: "Print Queue",
        href: "/visualizers/print-queue",
        description: "FIFO document spooling & fair scheduling in shared printers",
        difficulty: "Beginner",
        topics: ["FIFO Queue", "OS Spooling"],
        category: "applications",
        relatedTo: ["queue"],
      },
      {
        id: "file-system-explorer",
        title: "File System Explorer",
        shortTitle: "File System",
        href: "/visualizers/file-system-explorer",
        description: "Hierarchical directories, paths, and tree traversals",
        difficulty: "Intermediate",
        topics: ["Trees", "Paths", "Hierarchy"],
        category: "applications",
        relatedTo: ["tree"],
      },
      {
        id: "ecommerce-ranking",
        title: "E-Commerce Ranking",
        shortTitle: "E-Commerce Ranking",
        href: "/visualizers/ecommerce-ranking",
        description: "Dynamic product sorting by price, rating, and relevance",
        difficulty: "Intermediate",
        topics: ["Sorting", "Comparators", "Ranking"],
        category: "applications",
        relatedTo: ["sorting"],
      },
      {
        id: "prefix-search-visualizer",
        title: "Prefix Search",
        shortTitle: "Prefix Search",
        href: "/visualizers/prefix-search-visualizer",
        description: "Real-time autocomplete over arrays and prefix matching",
        difficulty: "Beginner",
        topics: ["Prefix Match", "Autocomplete"],
        category: "applications",
        relatedTo: ["array", "trie"],
      },
      {
        id: "mst-clustering",
        title: "MST Clustering",
        shortTitle: "MST Clustering",
        href: "/visualizers/mst-clustering",
        description: "Single-linkage hierarchical clustering using Minimum Spanning Trees",
        difficulty: "Intermediate",
        topics: ["Clustering", "MST", "Data Analysis"],
        category: "applications",
        relatedTo: ["mst"],
      },
      {
        id: "realtime-leaderboard",
        title: "Real-Time Leaderboard",
        shortTitle: "Leaderboard",
        href: "/visualizers/realtime-leaderboard",
        description: "Balanced AVL trees for fast score updates and rank queries",
        difficulty: "Advanced",
        topics: ["AVL Tree", "Rank Queries"],
        category: "applications",
        relatedTo: ["avl"],
      },
      {
        id: "performance-benchmark",
        title: "Performance Benchmark",
        shortTitle: "Benchmark",
        href: "/visualizers/performance-benchmark",
        description: "Compare execution time and operation counts on custom datasets",
        difficulty: "Advanced",
        topics: ["Big O", "Empirical Analysis"],
        category: "applications",
        relatedTo: ["sorting", "sorting-race"],
      },
    ],
  },
];

export function findNavContext(pathname: string): {
  section: NavSection | null;
  item: NavItem | null;
} {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (item.href === pathname) {
        return { section, item };
      }
    }
  }
  return { section: null, item: null };
}
