---
title: "[剑指 Offer 32-II] 从上到下打印二叉树 II"
date: 2021-02-18
path: swordoffer/剑指-offer-32-ii从上到下打印二叉树-ii
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/32-ii
---

## 题目

[原题 · LCR 150 彩灯装饰记录 II ↗](https://leetcode.cn/problems/cong-shang-dao-xia-da-yin-er-cha-shu-ii-lcof/)

从上到下按层打印二叉树，同一层的节点按从左到右的顺序打印，每一层打印到一行。

> 输入　`root = [3, 9, 20, null, null, 15, 7]`
>
> 输出　`[[3], [9, 20], [15, 7]]`
>
> 先读根 3，下一轮只取 9 和 20。此时刚入队的 15 和 7 留到第三轮。

**范围**　节点总数 ≤ 1000。

## 解题思路

每轮先记下队列的长度，只弹出这么多个节点，把它们的孩子依次排到队尾。这样每轮正好收集一层。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/32-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-32-II.cpp)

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
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> ans;
        if(!root)  return ans;
        bfs(root, ans);
        return ans;
    }

    void bfs(TreeNode* root, vector<vector<int>>& ans){
        if(!root) return ;
        queue<TreeNode*> q;
        q.push(root);
        vector<int> temp;
        int j = 1;
        while(q.size()){
            int n = q.size();
            temp.clear();
            j++;
            for(int i = n - 1;i >= 0;i--){
                auto t = q.front();
                temp.push_back(q.front()->val);
                q.pop();
                if(t->left) q.push(t->left);
                if(t->right) q.push(t->right);
            }
            if(j % 2 == 0) ans.push_back(temp);
            else {
                // reverse(temp.begin(), temp.end());
                ans.push_back(temp);
            }
        }
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-32-II.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(w)`。

每个节点进出队一次，队列及当层的暂存数组受最大层宽 w 限制。
