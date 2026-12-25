---
title: "[剑指 Offer 22] 链表中倒数第k个节点"
date: 2021-02-18
path: swordoffer/剑指-offer-22链表中倒数第k个节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
输入一个链表，输出该链表中倒数第k个节点。为了符合大多数人的习惯，本题从1开始计数，即链表的尾节点是倒数第1个节点。

例如，一个链表有 6 个节点，从头节点开始，它们的值依次是 1、2、3、4、5、6。这个链表的倒数第 2 个节点是值为 4 的节点。

示例：

给定一个链表: 1->2->3->4->5, 和 k = 2.

返回链表 4->5.
Related Topics 链表 双指针
```

## 参考实现

```cpp
/*
* 剑指 Offer 22 链表中倒数第k个节点
* 2021-02-18 11:34:11
* @author oxygenbytes
*/ 
#include "leetcode.h" 

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode* getKthFromEnd(ListNode* head, int k) {
        if(!head) return nullptr;

        ListNode* pre = head;
        while(k--){
            if(pre) pre = pre->next;
            else return nullptr;
        }

        ListNode* cur = head;
        while(pre){
            cur = cur->next;
            pre = pre->next;
        }
        return cur;
    }
};

     
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-22.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-22.cpp)
