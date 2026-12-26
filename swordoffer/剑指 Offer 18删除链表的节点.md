---
title: "[剑指 Offer 18] 删除链表的节点"
date: 2021-02-18
path: swordoffer/剑指-offer-18删除链表的节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/18
---

## 题目

[原题 · LCR 136 删除链表的节点 ↗](https://leetcode.cn/problems/shan-chu-lian-biao-de-jie-dian-lcof/)

给定一个单链表的头节点和一个值，删除值等于它的节点，返回新的头节点。

> 输入　`head = [4, 5, 1, 9]，val = 5`
>
> 输出　`[4, 1, 9]`
>
> 找到值为 5 的节点，让前面的 4 直接指向后面的 1。

**范围**　链表中各节点值互不相同，给定的值一定存在。

<details>
<summary>其他示例</summary>

- `head = [4,5,1,9], val = 1` → `[4,5,9]`

</details>

## 解题思路

若头节点就是目标，直接返回后继。否则找到目标的前驱，让它的 next 越过目标，指向目标后面的节点。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/18.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-18.cpp)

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
    ListNode* deleteNode(ListNode* head, int val) {
        ListNode dummy(-1);
        dummy.next = head;
        ListNode *p = &dummy;
        ListNode *cur = p;
        ListNode *pre = head;

        while(pre){
            if(pre->val == val){
                cur->next = pre->next;
                return p->next;
            }else{
                pre = pre->next;
                cur = cur->next;
            }
        }
        return p->next;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-18.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

最多找遍整条链表，删除时只需修改前驱的指针。
