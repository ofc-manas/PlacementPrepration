export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Topic = 'Array' | 'LinkedList' | 'Tree' | 'Graph' | 'DP' | 'String' | 'Stack';

export interface DSAQuestion {
  id: string;
  title: string;
  difficulty: Difficulty;
  topic: Topic;
  tags: string[];
  solveCount: number;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
}

export const dsaQuestions: DSAQuestion[] = [
  {
    id: 'q1', title: 'Two Sum', difficulty: 'Easy', topic: 'Array', tags: ['HashMap', 'Array'], solveCount: 4821,
    statement: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume each input has exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Only one valid answer exists.'],
  },
  {
    id: 'q2', title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Array', tags: ['DP', 'Divide and Conquer'], solveCount: 3211,
    statement: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum. Kadane's algorithm is the optimal approach.",
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'Subarray [4,-1,2,1] has sum = 6.' },
      { input: 'nums = [1]', output: '1' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
  },
  {
    id: 'q3', title: 'Reverse a Linked List', difficulty: 'Easy', topic: 'LinkedList', tags: ['Linked List', 'Recursion'], solveCount: 5103,
    statement: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
    ],
    constraints: ['Nodes in range [0, 5000]', '-5000 <= Node.val <= 5000'],
  },
  {
    id: 'q4', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Tree', tags: ['BFS', 'Tree', 'Queue'], solveCount: 2980,
    statement: 'Given the root of a binary tree, return the level order traversal of its nodes (left to right, level by level).',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
    ],
    constraints: ['Nodes in range [0, 2000]', '-1000 <= Node.val <= 1000'],
  },
  {
    id: 'q5', title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph', tags: ['DFS', 'BFS', 'Union Find'], solveCount: 2751,
    statement: 'Given an m x n 2D binary grid of "1"s (land) and "0"s (water), return the number of islands. An island is formed by connecting adjacent lands horizontally or vertically.',
    examples: [
      { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' },
      { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3' },
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300'],
  },
  {
    id: 'q6', title: 'Longest Common Subsequence', difficulty: 'Medium', topic: 'DP', tags: ['DP', 'String'], solveCount: 1893,
    statement: 'Given two strings text1 and text2, return the length of their longest common subsequence. If none, return 0.',
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'LCS is "ace" with length 3.' },
      { input: 'text1 = "abc", text2 = "abc"', output: '3' },
    ],
    constraints: ['1 <= text1.length, text2.length <= 1000', 'Only lowercase English characters.'],
  },
  {
    id: 'q7', title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', tags: ['Stack', 'String'], solveCount: 6201,
    statement: "Given a string s containing just '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type in the correct order.",
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only'],
  },
  {
    id: 'q8', title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'LinkedList', tags: ['Heap', 'Divide and Conquer'], solveCount: 987,
    statement: 'You are given an array of k linked-lists, each sorted in ascending order. Merge all into one sorted linked-list and return it.',
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' },
    ],
    constraints: ['k == lists.length', '0 <= k <= 10^4', '0 <= lists[i].length <= 500'],
  },
  {
    id: 'q9', title: 'Word Search', difficulty: 'Medium', topic: 'Graph', tags: ['Backtracking', 'DFS', 'Matrix'], solveCount: 1654,
    statement: 'Given an m x n grid of characters and a string word, return true if word exists in the grid. The word can be constructed from sequentially adjacent cells (horizontally or vertically).',
    examples: [
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' },
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"', output: 'true' },
    ],
    constraints: ['1 <= m, n <= 6', 'word.length <= 15'],
  },
  {
    id: 'q10', title: 'Coin Change', difficulty: 'Medium', topic: 'DP', tags: ['DP', 'BFS'], solveCount: 2112,
    statement: 'Given an integer array coins and an integer amount, return the fewest number of coins needed to make up that amount. Return -1 if impossible.',
    examples: [
      { input: 'coins = [1,5,11,25], amount = 30', output: '2', explanation: '25 + 5 = 30' },
      { input: 'coins = [2], amount = 3', output: '-1' },
    ],
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
  },
  {
    id: 'q11', title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'String', tags: ['DP', 'Two Pointers'], solveCount: 2887,
    statement: 'Given a string s, return the longest palindromic substring in s.',
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also valid.' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    constraints: ['1 <= s.length <= 1000', 's consists of digits and English letters.'],
  },
  {
    id: 'q12', title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph', tags: ['DFS', 'Topological Sort'], solveCount: 1421,
    statement: 'There are numCourses courses labeled 0 to numCourses-1. Given prerequisites[i] = [ai, bi], return true if you can finish all courses (no cycle).',
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false' },
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
  },
];
