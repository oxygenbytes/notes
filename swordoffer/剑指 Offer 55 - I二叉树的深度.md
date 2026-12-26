---
title: "[剑指 Offer 55-I] 二叉树的深度"
date: 2021-02-18
path: swordoffer/剑指-offer-55-i二叉树的深度
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/55-i
---

## 题目

[原题 · LCR 175 计算二叉树的深度 ↗](https://leetcode.cn/problems/er-cha-shu-de-shen-du-lcof/)

输入一棵二叉树的根节点，求该树的深度。从根节点到叶节点依次经过的节点（含根、叶节点）形成树的一条路径，最长路径的长度为树的深度。

> 输入　`root = [1, 2, 3, 4]`
>
> 输出　`3`
>
> 从 1 经过 2 走到 4，最长的一条路有 3 个节点。

**范围**　节点总数 ≤ 10000。

## 解题思路

空树深度为 0。分别求左右子树的深度，取较大的一个，再加上当前这一层。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/55-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-55-I.cpp)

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
    int maxDepth(TreeNode* root) {
        if(!root) return 0;
        return max(maxDepth(root->left), maxDepth(root->right)) + 1;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-55-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

每个节点只算一次高度，栈上最多留一条高度为 h 的路径。
