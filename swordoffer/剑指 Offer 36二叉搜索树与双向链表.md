---
title: "[剑指 Offer 36] 二叉搜索树与双向链表"
date: 2021-02-18
path: swordoffer/剑指-offer-36二叉搜索树与双向链表
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/36
---

## 题目

[原题 · LCR 155 将二叉搜索树转化为排序的双向链表 ↗](https://leetcode.cn/problems/er-cha-sou-suo-shu-yu-shuang-xiang-lian-biao-lcof/)

输入一棵二叉搜索树，将它原地转换成有序的循环双向链表。左指针指向前驱，右指针指向后继。返回最小节点，首尾也要互相连接。

> 输入　`root = [4, 2, 5, 1, 3]`
>
> 输出　`1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5 ⇄ 1`
>
> 中序得到 1 到 5。最后还要让 5 的后继指回 1，1 的前驱指回 5。

**范围**　节点值互不相同，要求原地修改，不另建节点。空树返回空指针。

## 解题思路

中序访问时记住前一个节点，让它的右指针和当前节点的左指针互相指向对方。最后把首尾再连起来。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/36.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/36.cpp)

```cpp
/*
// Definition for a Node.
class Node {
public:
    int val;
    Node* left;
    Node* right;

    Node() {}

    Node(int _val) {
        val = _val;
        left = NULL;
        right = NULL;
    }

    Node(int _val, Node* _left, Node* _right) {
        val = _val;
        left = _left;
        right = _right;
    }
};
*/
class Solution {
public:
    Node *pre = nullptr, *head = nullptr;
    Node* treeToDoublyList(Node* root) {
        if(!root) return nullptr;
        pre = head = nullptr;
        dfs(root);
        head->left = pre;
        pre->right = head;
        return head;
    }

    void dfs(Node* root){
        if(!root) return ;
        dfs(root->left);

        if(pre) pre->right = root;
        else head = root;
        root->left = pre;
        pre = root;

        dfs(root->right);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-36.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-36.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(h)`。

每个节点访问一次，原地改写左右指针。递归栈深度为树高 h。
