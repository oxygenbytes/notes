---
title: "[剑指 Offer 32-III] 从上到下打印二叉树 III"
date: 2021-02-18
path: swordoffer/剑指-offer-32-iii从上到下打印二叉树-iii
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/32-iii
---

## 题目

[原题 · LCR 151 彩灯装饰记录 III ↗](https://leetcode.cn/problems/cong-shang-dao-xia-da-yin-er-cha-shu-iii-lcof/)

请实现一个函数按照之字形顺序打印二叉树，即第一行按照从左到右的顺序打印，第二层按照从右到左的顺序打印，第三行再按照从左到右的顺序打印，其他行以此类推。

> 输入　`root = [1, 2, 3, 4, 5, 6]`
>
> 输出　`[[1], [3, 2], [4, 5, 6]]`
>
> 根单独一层，第二层反过来读 3、2，第三层又从 4 开始正着读。

**范围**　节点总数 ≤ 1000。

## 解题思路

先按队列长度划分层次，孩子始终从左往右入队。偶数层把收集到的值倒过来，下一层的入队顺序不受影响。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/32-iii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-32-III.cpp)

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
                reverse(temp.begin(), temp.end());
                ans.push_back(temp);
            }
        }
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-32-III.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(w)`。

层序遍历和隔层反转合计只处理线性多个节点，w 为最大层宽。
