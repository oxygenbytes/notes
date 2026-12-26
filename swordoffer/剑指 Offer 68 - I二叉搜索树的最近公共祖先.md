---
title: "[剑指 Offer 68-I] 二叉搜索树的最近公共祖先"
date: 2021-02-18
path: swordoffer/剑指-offer-68-i二叉搜索树的最近公共祖先
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/68-i
---

## 题目

[原题 · LCR 193 求二叉搜索树的最近公共祖先 ↗](https://leetcode.cn/problems/er-cha-sou-suo-shu-de-zui-jin-gong-gong-zu-xian-lcof/)

给定一棵二叉搜索树和其中的两个节点 p、q，找出它们最近的公共祖先。一个节点可以是它自己的祖先。

> 输入　`root = [6, 2, 8, 0, 4, 7, 9]，p = 2，q = 8`
>
> 输出　`6`
>
> 2 和 8 分别在 6 的两边，左右递归各返回一个目标，最近公共祖先就是 6。

**范围**　所有节点的值唯一，p 和 q 是树中两个不同的节点。

## 解题思路

这里用的是普通二叉树也适用的递归写法。遇到目标就把节点返回给上层。如果左、右分支各找到一个目标，当前节点就是最近公共祖先。只有一边找到，就把那一边的结果继续向上传。

这道题还可以利用搜索树的大小关系。如果两个目标都小于根，就只走左边。都大于根，就只走右边。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/68-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-68-I.cpp)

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

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-68-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

这里沿两棵子树递归，最坏会访问整棵树，调用栈深度为树高 h。利用搜索树的大小关系只沿一条分支走，时间可以降到 `O(h)`。
