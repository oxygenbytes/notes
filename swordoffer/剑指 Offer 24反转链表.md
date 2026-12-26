---
title: "[剑指 Offer 24] 反转链表"
date: 2021-02-18
path: swordoffer/剑指-offer-24反转链表
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/24
---

## 题目

[原题 · LCR 141 训练计划 III ↗](https://leetcode.cn/problems/fan-zhuan-lian-biao-lcof/)

定义一个函数，输入一个链表的头节点，反转该链表并输出反转后链表的头节点。

> 输入　`head = [1, 2, 3, 4]`
>
> 输出　`[4, 3, 2, 1]`
>
> 最后一个节点 4 成为新头。递归返回时，3、2、1 依次接到后面。

**范围**　0 ≤ 节点个数 ≤ 5000。

## 解题思路

先递归反转头节点之后的链。返回时让原来的第二个节点指回头节点，再把原头的 next 清空，避免成环。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/24.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-24.cpp)

```cpp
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
    ListNode* reverseList(ListNode* head) {
        if(!head || !head->next) return head;
        ListNode* newHead = reverseList(head->next);
        head->next->next = head;
        head->next = nullptr;
        return newHead;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-24.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

每个节点递归一次，改链只需常数步，栈上最深有 n 层调用。
