---
title: "[剑指 Offer 25] 合并两个排序的链表"
date: 2021-02-18
path: swordoffer/剑指-offer-25合并两个排序的链表
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/25
---

## 题目

[原题 · LCR 142 训练计划 IV ↗](https://leetcode.cn/problems/he-bing-liang-ge-pai-xu-de-lian-biao-lcof/)

输入两个递增排序的链表，合并这两个链表并使新链表中的节点仍然是递增排序的。

> 输入　`a = [1, 2, 4]，b = [1, 3, 4]`
>
> 输出　`[1, 1, 2, 3, 4, 4]`
>
> 先取两个 1，接下来依次取 2、3。两个链表末尾的 4 都保留。

**范围**　0 ≤ 链表长度 ≤ 1000。

## 解题思路

比较两个头节点，把值较小的接到结果末尾，再从对应的链表向后走一步。一条链用完就接上另一条的剩余部分。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/25.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-25.cpp)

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
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        if(!l1 || !l2) return l1 ? l1 : l2;

        ListNode dummy(-1);
        ListNode* p = &dummy;
        dummy.next = l1->val > l2->val ? l2 : l1;
        while(l1 && l2){
            if(l1->val > l2->val){
                ListNode* temp = l2->next;
                p->next = l2;
                l2 = temp;
            }else{
                ListNode* temp = l1->next;
                p->next = l1;
                l1 = temp;
            }
            p = p->next;
        }
        if(l1) p->next = l1;
        if(l2) p->next = l2;
        return dummy.next;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-25.cpp)

## 复杂度分析

**时间**　`O(m+n)`。

**额外空间**　`O(1)`。

每个节点最多处理一次，直接串起原来的节点。
