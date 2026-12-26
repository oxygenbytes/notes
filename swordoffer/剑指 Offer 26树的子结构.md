---
title: "[剑指 Offer 26] 树的子结构"
date: 2021-02-18
path: swordoffer/剑指-offer-26树的子结构
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/26
---

## 题目

[原题 · LCR 143 子结构判断 ↗](https://leetcode.cn/problems/shu-de-zi-jie-gou-lcof/)

输入两棵二叉树A和B，判断B是不是A的子结构。(约定空树不是任意一个树的子结构)

B是A的子结构， 即 A中有出现和B相同的结构和节点值。

> 输入　`root = [3, 4, 5, 1, 2]，other = [4, 1]`
>
> 输出　`true`
>
> 从 A 的节点 4 开始，左孩子刚好是 1。B 没有右孩子，A 多出来的 2 不影响匹配。

**范围**　0 ≤ 节点个数 ≤ 10000。

<details>
<summary>其他示例</summary>

- `A = [1,2,3], B = [3,1]` → `false`

</details>

## 解题思路

把 A 的每个同值节点当作候选起点，同时向下比较。B 的分支走完就算匹配，A 多出来的孩子不影响结果。空的 B 按题意不算子结构。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/26.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-26.cpp)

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
    bool isSubStructure(TreeNode* A, TreeNode* B) {
        if (!A || !B) return false;
        if(isPart(A, B)) return true;
        return isSubStructure(A->left, B) || isSubStructure(A->right, B);

    }
    bool isPart(TreeNode* a, TreeNode* b){
        if(!b) return true;
        if(!a) return false;
        if(a->val != b->val) return false;
        return isPart(a->left, b->left) && isPart(a->right, b->right);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-26.cpp)

## 复杂度分析

**时间**　`O(mn)`。

**额外空间**　`O(h)`。

A 有 m 个候选起点，每次最多比较 B 的 n 个节点。栈深受 A 的树高 h 限制。
