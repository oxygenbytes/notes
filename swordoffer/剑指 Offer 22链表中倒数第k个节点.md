---
title: "[剑指 Offer 22] 链表中倒数第k个节点"
date: 2021-02-18
path: swordoffer/剑指-offer-22链表中倒数第k个节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/22
---

## 题目

[原题 · LCR 140 训练计划 II ↗](https://leetcode.cn/problems/lian-biao-zhong-dao-shu-di-kge-jie-dian-lcof/)

输入一个链表，输出该链表中倒数第k个节点。为了符合大多数人的习惯，本题从1开始计数，即链表的尾节点是倒数第1个节点。

> 输入　`head = [1, 2, 3, 4, 5]，k = 2`
>
> 输出　`值为 4 的节点，后续链表为 [4, 5]`
>
> 从链尾数，5 是第一个，4 是第二个。返回值是指向 4 的节点。

**范围**　1 ≤ k ≤ 链表长度，按原题从 1 开始倒数。

## 解题思路

先让前指针走 k 步，再让两个指针同时向后移动。前指针走到空时，后指针到结尾还剩 k 个节点。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/22.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-22.cpp)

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

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-22.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

前指针走完整条链，后指针少走 k 步。只需要两个指针。
