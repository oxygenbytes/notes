---
title: "[剑指 Offer 55-II] 平衡二叉树"
date: 2021-02-18
path: swordoffer/剑指-offer-55-ii平衡二叉树
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/55-ii
---

## 题目

[原题 · LCR 176 判断是否为平衡二叉树 ↗](https://leetcode.cn/problems/ping-heng-er-cha-shu-lcof/)

输入一棵二叉树的根节点，判断该树是不是平衡二叉树。如果某二叉树中任意节点的左右子树的深度相差不超过1，那么它就是一棵平衡二叉树。

> 输入　`root = [1, 2, 3, 4]`
>
> 输出　`true`
>
> 节点 2 只有一个孩子，高度差为 1。根的左右两边也只差 1。

**范围**　0 ≤ 树的结点个数 ≤ 10000。

## 解题思路

每个节点都要满足左右子树高度差不超过 1。先分别检查两个子树，再比较当前节点两侧的高度。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/55-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-55-II.cpp)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    bool isBalanced(TreeNode* root) {
        if(!root) return true;
        return isBalanced(root->left) && isBalanced(root->right) && abs(bfs(root->right) - bfs(root->left)) < 2;
    }
    int bfs(TreeNode* root){
        if(!root) return 0;
        return max(bfs(root->left), bfs(root->right)) + 1;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-55-II.cpp)

## 复杂度分析

**时间**　`O(n log n)`。

**额外空间**　`O(h)`。

先检查两个子树，通过后再求高度。平衡子树内每个节点至多被对数层祖先重复计入。调用栈最深为树高 h。
