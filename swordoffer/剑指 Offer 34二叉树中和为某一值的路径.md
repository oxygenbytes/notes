---
title: "[剑指 Offer 34] 二叉树中和为某一值的路径"
date: 2021-02-18
path: swordoffer/剑指-offer-34二叉树中和为某一值的路径
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/34
---

## 题目

[原题 · LCR 153 二叉树中和为目标值的路径 ↗](https://leetcode.cn/problems/er-cha-shu-zhong-he-wei-mou-yi-zhi-de-lu-jing-lcof/)

输入一棵二叉树和一个整数，打印出二叉树中节点值的和为输入整数的所有路径。从树的根节点开始往下一直到叶节点所经过的节点形成一条路径。

> 输入　`root = [5, 4, 8, 11, null, 7, 4]，target = 20`
>
> 输出　`[[5, 4, 11], [5, 8, 7]]`
>
> 5、4、11 和 5、8、7 都从根走到了叶子，两条路的和都是 20。

**范围**　节点总数 ≤ 10000。

## 解题思路

沿途把节点加入路径并减去节点值。只有到达叶子且剩余值为 0 才记录。退出节点前弹出它，其他分支才能复用路径。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/34.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-34.cpp)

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
    vector<vector<int>> res;
    vector<int> cur;

    vector<vector<int>> pathSum(TreeNode* root, int sum) {
        if(!root) return res;
        dfs(root, sum);
        return res;
    }
    void dfs(TreeNode* root, int sum){
        if(!root) return ;
        cur.push_back(root->val);
        sum -= root->val;
        if(!root->left && !root->right && !sum) res.push_back(cur);
        dfs(root->left, sum);
        dfs(root->right, sum);
        sum += root->val;
        cur.pop_back();
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-34.cpp)

## 复杂度分析

**时间**　`O(n+L)`。

**额外空间**　`O(h)`。

遍历 n 个节点，找到答案后还要复制合计 L 个节点值。当前路径和递归栈最多为树高 h。
