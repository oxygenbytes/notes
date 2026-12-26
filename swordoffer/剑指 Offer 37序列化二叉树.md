---
title: "[剑指 Offer 37] 序列化二叉树"
date: 2021-02-18
path: swordoffer/剑指-offer-37序列化二叉树
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/37
---

## 题目

[原题 · LCR 156 序列化与反序列化二叉树 ↗](https://leetcode.cn/problems/xu-lie-hua-er-cha-shu-lcof/)

请实现两个函数，分别用来序列化和反序列化二叉树。前者把树写成字符串，后者读回这棵树。示例用层序数组表示输入的树。

> 输入　`root = [1, 2, null, 3]`
>
> 输出　`"1 2 3 null null null null "`
>
> 前序先读 1、2、3，接着两个空位说明 3 是叶子。空位也要写出，才能还原树形。

**范围**　节点值和左右子树均须还原，空树也要能够往返转换。

## 解题思路

用前序把根、左、右依次写出，空节点也写一个 null 占位。读回时遇到 null 就结束当前分支，其他值按原次序建树。

图解用逗号分隔节点，下面的 C++ 用空格分隔。两边都按前序写出空节点，读回时用各自的分隔符。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/37.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-37.cpp)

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
class Codec {
public:

    // Encodes a tree to a single string.
    string serialize(TreeNode* root) {
        string res;
        dfs_s(root, res);
        return res;
    }

    void dfs_s(TreeNode* root, string& res){
        if(!root){
            res += "null ";
            return ;
        }

        res += to_string(root->val) + ' ';
        dfs_s(root->left, res);
        dfs_s(root->right, res);
    }
    // Decodes your encoded data to tree.
    TreeNode* deserialize(string data) {
        int u = 0;
        return dfs_d(data, u);
    }

    TreeNode* dfs_d(string data, int &u){
        // return nullptr;
        if(u == data.size()) return nullptr;
        int k = u;
        while(data[k] != ' ') k++;
        if(data[u] == 'n'){
            u = k + 1;
            return nullptr;
        }
        bool flag = false;
        if(data[u] == '-'){

            flag = true;
        }
        int val = 0;
        u = (flag ? u+1 : u);
        for(int i = u;i < k;i++){
            val = val * 10 + data[i] - '0';

        }
        if(flag) val = -val;
        u = k + 1;
        auto root = new TreeNode(val);
        root->left = dfs_d(data, u);
        root->right = dfs_d(data, u);
        return root;
    }
};

// Your Codec object will be instantiated and called as such:
// Codec codec;
// codec.deserialize(codec.serialize(root));
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-37.cpp)

## 复杂度分析

**时间**　序列化 `O(n)`，当前反序列化写法最坏 `O(n²)`。

**额外空间**　序列化 `O(h)`，当前反序列化写法最坏 `O(nh)`。

n 是节点数，h 是树高。前序遍历本身只走一遍。这里的 `dfs_d(string data, int &u)` 按值传入整段字符串，每次递归都复制一遍，最深时同时保留 h 层副本。把 data 改成 `const string&`，读回时也只要线性时间和递归栈的空间。
