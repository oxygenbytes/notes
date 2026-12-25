---
title: "[剑指 Offer 06] 从尾到头打印链表"
date: 2021-02-18
path: swordoffer/剑指-offer-06从尾到头打印链表
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
输入一个链表的头节点，从尾到头反过来返回每个节点的值（用数组返回）。

示例 1：

输入：head = [1,3,2]
输出：[2,3,1]

限制：

0 <= 链表长度 <= 10000
Related Topics 链表
```

## 参考实现

```cpp
/*
* 剑指 Offer 06 从尾到头打印链表
* 2021-02-18 11:29:03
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
    vector<int> reversePrint(ListNode* head) {
        vector<int> ans;

        ListNode* p = head;
        while(p){
            ans.push_back(p->val);
            p = p->next;
        }

        return vector<int>(ans.rbegin(), ans.rend());
    }
};

     
```

## JavaScript 解法

```js
var reversePrint = function(head) {
    let arr = [];

    let ptr = head;
    while (ptr != null) {
        arr.push(ptr.val);
        ptr = ptr.next;
    }

    return arr.reverse();
};
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-06.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-06.cpp) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-06.js)
