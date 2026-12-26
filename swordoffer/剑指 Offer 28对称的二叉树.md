---
title: "[剑指 Offer 28] 对称的二叉树"
date: 2021-02-18
path: swordoffer/剑指-offer-28对称的二叉树
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/28
---

## 题目

[原题 · LCR 145 判断对称二叉树 ↗](https://leetcode.cn/problems/dui-cheng-de-er-cha-shu-lcof/)

请实现一个函数，用来判断一棵二叉树是不是对称的。如果一棵二叉树和它的镜像一样，那么它是对称的。

> 输入　`root = [1, 2, 2, 3, 4, 4, 3]`
>
> 输出　`true`
>
> 左边从外到内是 3、4，右边从外到内也是 3、4。

**范围**　0 ≤ 节点个数 ≤ 1000。

<details>
<summary>其他示例</summary>

- `root = [1,2,2,null,3,null,3]` → `false`

</details>

## 解题思路

成对比较左、右子树。两个节点值要相同，外侧两个孩子互为镜像，内侧两个孩子也要互为镜像。空节点必须同时出现。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/28.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-28.cpp)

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
    bool isSymmetric(TreeNode* root) {
        if(!root) return true;
        return symmetric(root->left, root->right);
    }
    bool symmetric(TreeNode* l, TreeNode* r){
        if(!l && !r) return true;
        if(!l || !r) return false;
        if(l->val != r->val) return false;
        return symmetric(l->left, r->right) && symmetric(l->right, r->left);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-28.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

镜像位置成对比较一次，递归栈最深为树高 h。
