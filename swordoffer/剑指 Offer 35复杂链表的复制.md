---
title: "[剑指 Offer 35] 复杂链表的复制"
date: 2021-02-18
path: swordoffer/剑指-offer-35复杂链表的复制
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/35
---

## 题目

[原题 · LCR 154 随机链表的复制 ↗](https://leetcode.cn/problems/fu-za-lian-biao-de-fu-zhi-lcof/)

请实现复杂链表的深拷贝。每个节点除了 next 之外，还有一个 random 指针，可指向链表中的任意节点或空。新链表不能指回原链表，示例用下标表示随机指针的指向。

> 输入　`head = [7, 13, 11, 10]，random = [null, 0, 3, 2]`
>
> 输出　`副本中各节点的 [值, 随机指针下标] 为 [[7, null], [13, 0], [11, 3], [10, 2]]`
>
> 原节点 13 的随机指针指向第一个节点 7，副本也要指向新链表里的 7。

**范围**　链表至多 1000 个节点，random 只能指向链表中的节点或为空。

## 解题思路

把副本插到原节点后面。原节点随机指向谁，副本就指向那个节点的后继。最后把原链和副本链拆开。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/35.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-35.cpp)

```cpp
/*
// Definition for a Node.
class Node {
public:
    int val;
    Node* next;
    Node* random;

    Node(int _val) {
        val = _val;
        next = NULL;
        random = NULL;
    }
};
*/
class Solution {
public:
    Node* copyRandomList(Node* head) {
        if(!head) return nullptr;

        auto p = head;
        Node* q;

        while(p){
            q = p->next;
            p->next = new Node(p->val);
            p->next->next =q;
            p = q;
        }

        Node* cp = nullptr;
        p = head;

        while(p){
            cp = p->next;
            q = p->next->next;
            cp->random = p->random ? p->random->next : nullptr;
            p = q;
        }

        Node* res = head->next;
        p = head;

        while(p){
            cp = p->next;
            q = p->next->next;
            p->next = q;
            cp->next = q ? q->next : nullptr;
            p = q;
        }

        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-35.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

插入副本、连接随机指针、拆分链表各走一遍，借用原链表保存新旧节点的对应关系。
