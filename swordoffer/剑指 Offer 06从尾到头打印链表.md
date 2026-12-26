---
title: "[剑指 Offer 06] 从尾到头打印链表"
date: 2021-02-18
path: swordoffer/剑指-offer-06从尾到头打印链表
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/06
---

## 题目

[原题 · LCR 123 图书整理 I ↗](https://leetcode.cn/problems/cong-wei-dao-tou-da-yin-lian-biao-lcof/)

输入一个链表的头节点，从尾到头反过来返回每个节点的值（用数组返回）。

> 输入　`head = [1, 2, 3, 4]`
>
> 输出　`[4, 3, 2, 1]`
>
> 链表从 1 连到 4，返回的数组从尾节点 4 开始读。链表里的指针不用改。

**范围**　0 ≤ 链表长度 ≤ 10000。

<details>
<summary>其他示例</summary>

- `head = [1,3,2]` → `[2,3,1]`

</details>

## 解题思路

单链表只能向后走。先把节点的值依次存到数组，再用反向迭代器从尾到头构造结果，不改链表。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/06.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-06.cpp)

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

### JavaScript 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/06.js)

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

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-06.cpp) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-06.js)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

走一遍链表，再把临时数组倒着复制到结果里。临时数组保存 n 个值。

JavaScript 版直接在结果数组上反转，不用另存一份同样长度的数组。
