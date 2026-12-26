---
title: "[剑指 Offer 32-I] 从上到下打印二叉树"
date: 2021-02-18
path: swordoffer/剑指-offer-32-i从上到下打印二叉树
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/32-i
---

## 题目

[原题 · LCR 149 彩灯装饰记录 I ↗](https://leetcode.cn/problems/cong-shang-dao-xia-da-yin-er-cha-shu-lcof/)

从上到下打印出二叉树的每个节点，同一层的节点按照从左到右的顺序打印。

> 输入　`root = [1, 2, 3, null, 4]`
>
> 输出　`[1, 2, 3, 4]`
>
> 从上往下先读 1，再读 2、3，最后读 4，直接把三层接在一起。

**范围**　节点总数 ≤ 1000。

## 解题思路

根节点先入队。每次取出队头，记下节点值，再依次把左孩子和右孩子放到队尾。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/32-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-32-I.cpp)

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
    vector<int> levelOrder(TreeNode* root) {
        vector<int> ans;
        if(!root) return ans;
        bfs(root, ans);
        return ans;
    }

    void bfs(TreeNode* root, vector<int>& ans){
        if(!root) return ;
        queue<TreeNode*> q;
        q.push(root);
        while(q.size()){
            TreeNode* t = q.front();
            ans.push_back(t->val);
            q.pop();
            if(t->left) q.push(t->left);
            if(t->right) q.push(t->right);
        }
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-32-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(w)`。

节点各进出队一次，队列中最多是相邻两层的部分节点，w 为最大层宽。
