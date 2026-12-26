---
title: "[剑指 Offer 68-II] 二叉树的最近公共祖先"
date: 2021-02-18
path: swordoffer/剑指-offer-68-ii二叉树的最近公共祖先
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/68-ii
---

## 题目

[原题 · LCR 194 寻找二叉树的最近公共祖先 ↗](https://leetcode.cn/problems/er-cha-shu-de-zui-jin-gong-gong-zu-xian-lcof/)

给定一棵二叉树和其中的两个节点 p、q，找出它们最近的公共祖先。一个节点可以是它自己的祖先。

> 输入　`root = [3, 5, 1, 6, 2, 0, 8]，p = 5，q = 1`
>
> 输出　`3`
>
> 从 3 往左能找到 5，往右能找到 1。左右分支都非空时返回 3。

**范围**　所有节点的值唯一，p 和 q 是树中两个不同的节点。

## 解题思路

遇到目标节点就返回它。左右两边都返回非空节点时，当前节点就是分叉点。只有一边找到时就把那边的结果传上去。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/68-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-68-II.cpp)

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
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if(!root) return nullptr;
        if(root == p || root == q) return root;
        TreeNode* l = lowestCommonAncestor(root->left, p, q);
        TreeNode* r = lowestCommonAncestor(root->right, p, q);
        if(l && r) return root;
        return l ? l : r;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-68-II.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

每个节点最多访问一次，递归栈最深为树高 h。
