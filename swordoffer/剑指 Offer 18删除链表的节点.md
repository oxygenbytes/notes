---
title: "[剑指 Offer 18] 删除链表的节点"
date: 2021-02-18
path: swordoffer/剑指-offer-18删除链表的节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
给定单向链表的头指针和一个要删除的节点的值，定义一个函数删除该节点。

返回删除后的链表的头节点。

注意：此题对比原题有改动

示例 1:

输入: head = [4,5,1,9], val = 5
输出: [4,1,9]
解释: 给定你链表中值为 5 的第二个节点，那么在调用了你的函数之后，该链表应变为 4 -> 1 -> 9.

示例 2:

输入: head = [4,5,1,9], val = 1
输出: [4,5,9]
解释: 给定你链表中值为 1 的第三个节点，那么在调用了你的函数之后，该链表应变为 4 -> 5 -> 9.

说明：

题目保证链表中节点的值互不相同
若使用 C 或 C++ 语言，你不需要 free 或 delete 被删除的节点

Related Topics 链表
```

## 参考实现

```cpp
/*
* 剑指 Offer 18 删除链表的节点
* 2021-02-18 11:32:41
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

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-18.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-18.cpp)
