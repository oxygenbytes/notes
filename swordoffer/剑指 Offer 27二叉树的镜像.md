---
title: "[剑指 Offer 27] 二叉树的镜像"
date: 2021-02-18
path: swordoffer/剑指-offer-27二叉树的镜像
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/27
---

## 题目

[原题 · LCR 144 翻转二叉树 ↗](https://leetcode.cn/problems/er-cha-shu-de-jing-xiang-lcof/)

输入一棵二叉树，输出它的镜像。每个节点的左子树和右子树都要互换。

> 输入　`root = [4, 2, 7, 1, 3, 6, 9]`
>
> 输出　`[4, 7, 2, 9, 6, 3, 1]`
>
> 2 和 7 交换位置，各自的左右孩子也对调。

**范围**　0 ≤ 节点个数 ≤ 1000。

## 解题思路

先记住左右孩子。把原来的左子树递归翻转后接到右边，再把原来的右子树递归翻转后接到左边。若没事先保存，第一步就会覆盖原来的右孩子。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/27.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-27.cpp)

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
    TreeNode* mirrorTree(TreeNode* root) {
        if(!root) return nullptr;
        auto l = root->left;
        auto r = root->right;
        root->right = mirrorTree(l);
        root->left = mirrorTree(r);
        return root;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-27.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

每个节点只交换一次孩子，栈深最多为树高 h。
