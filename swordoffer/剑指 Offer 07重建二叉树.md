---
title: "[剑指 Offer 07] 重建二叉树"
date: 2021-02-18
path: swordoffer/剑指-offer-07重建二叉树
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/07
---

## 题目

[原题 · LCR 124 推理二叉树 ↗](https://leetcode.cn/problems/zhong-jian-er-cha-shu-lcof/)

输入某二叉树的前序遍历和中序遍历结果，请重建该二叉树。假设两个遍历序列都不含重复的数字。

> 输入　`preorder = [3, 9, 20, 15, 7]，inorder = [9, 3, 15, 20, 7]`
>
> 输出　`[3, 9, 20, null, null, 15, 7]`
>
> 先序的 3 是根。中序里它的左边只有 9，剩下的 15、20、7 都在右子树。

**范围**　0 ≤ 节点个数 ≤ 5000。

## 解题思路

前序的第一个节点是根。在中序里找到它的位置，左边的长度决定前序中接下来多少项属于左子树，剩下的归右子树，递归构建即可。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/07.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-07.cpp)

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
    unordered_map<int, int> mp;
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        int m = preorder.size();
        int n = inorder.size();
        if(m != n) return nullptr;

        for(int i = 0;i < inorder.size();i++)
            mp[inorder[i]] = i;

        return build(preorder, 0, m-1, inorder, 0, n-1);

    }
    TreeNode* build(vector<int>& pre, int pl, int pr, vector<int>& ino, int il, int ir){
        if(pl > pr) return nullptr;

        TreeNode *root = new TreeNode(pre[pl]);
        int pos = mp[pre[pl]];


        root->left = build(pre, pl + 1, pl + pos - il, ino, il, pos -1);
        root->right = build(pre, pl + pos -il + 1, pr, ino, pos + 1, ir);
        return root;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-07.cpp)

## 复杂度分析

**时间**　平均 `O(n)`。

**额外空间**　`O(n)`。

先建中序下标表，每个节点只定位一次。表有 n 项，递归最深 n 层。
