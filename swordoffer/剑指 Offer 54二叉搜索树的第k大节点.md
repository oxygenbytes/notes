---
title: "[剑指 Offer 54] 二叉搜索树的第k大节点"
date: 2021-02-18
path: swordoffer/剑指-offer-54二叉搜索树的第k大节点
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/54
---

## 题目

[原题 · LCR 174 寻找二叉搜索树中的目标节点 ↗](https://leetcode.cn/problems/er-cha-sou-suo-shu-de-di-kda-jie-dian-lcof/)

给定一棵二叉搜索树，找出其中第 k 大的节点，返回节点值。最大的节点排在第 1 位。

> 输入　`root = [5, 3, 6, 2, 4]，k = 2`
>
> 输出　`5`
>
> 中序得到 2、3、4、5、6。倒着数第二个是 5。

**范围**　1 ≤ k ≤ 二叉搜索树元素个数。

## 解题思路

中序遍历搜索树得到升序数组，反转后，第 k 大就落在下标 k−1。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/54.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-54.cpp)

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
    vector<int> ans;
    int kthLargest(TreeNode* root, int k) {
        dfs(root);
        reverse(ans.begin(), ans.end());
        return ans[k-1];
    }
    void dfs(TreeNode* root){
        if(!root) return ;
        dfs(root->left) ;
        ans.push_back(root->val);
        dfs(root->right);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-54.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

遍历和反转各走一遍，数组保存全部节点的值。
