---
title: "[剑指 Offer 52] 两个链表的第一个公共节点"
date: 2021-02-18
path: swordoffer/剑指-offer-52两个链表的第一个公共节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/52
---

## 题目

[原题 · LCR 171 训练计划 V ↗](https://leetcode.cn/problems/liang-ge-lian-biao-de-di-yi-ge-gong-gong-jie-dian-lcof/)

输入两个单链表的头节点，找出它们的第一个公共节点。若两条链表不相交，返回空指针。示例中 a、b 分别表示相交前的两段，shared 是共用的尾部。

> 输入　`a = [4, 1]，b = [5, 6, 1]，shared = [8, 4, 5]`
>
> 输出　`值为 8 的公共节点`
>
> 两条链表先对齐长度。两个值为 1 的节点地址不同，共用的第一个节点是 8。

**范围**　0 ≤ 两条链表各自的长度 ≤ 2 × 10⁴，链表无环，要求保留原结构。

## 解题思路

分别计算两条链的长度，让长链先走长度差。此后同步前进，第一个地址相同的节点就是交点。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/52.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-52.cpp)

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
    ListNode *getIntersectionNode(ListNode *ha, ListNode *hb) {
        if(!ha || !hb){
            return nullptr;
        }
        int lena = 0, lenb = 0;
        ListNode *p = ha, *q = hb;

        while(p)  p = p->next, lena++;
        while(q)  q = q->next, lenb++;


        if(lena > lenb){
            p = ha;
            q = hb;
        }else{
            p = hb;
            q = ha;
        }

        int gap = abs(lena-lenb);
        while(gap--){
            p = p->next;
        }

        while(p && q){
            if(p == q) return p;
            p = p->next;
            q = q->next;
        }

        return nullptr;

    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-52.cpp)

## 复杂度分析

**时间**　`O(m+n)`。

**额外空间**　`O(1)`。

先分别走完长度为 m、n 的链表，较长者多走几步后同步比较，无需存节点地址。
