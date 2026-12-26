---
title: "[19] 删除链表的倒数第 N 个结点"
date: 2021-02-26
path: leetcode/list/19-ii删除链表的倒数第-n-个结点
topic: 链表
tags:
  - LeetCode
draft: false
visualization: leetcode/19-ii
---

## 题目

[原题 ↗](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

给你一个链表，删除链表的倒数第 n 个结点，并且返回链表的头结点。

进阶，你能尝试使用一趟扫描实现吗？

> 输入　`head = [1, 2, 3, 4, 5]，n = 2`
>
> 输出　`[1, 2, 3, 5]`
>
> 从末尾数，5 是第一个，4 是第二个。让 3 直接指向 5。

**范围**　链表中结点的数目为 sz，1 ≤ sz ≤ 30，0 ≤ Node.val ≤ 100，1 ≤ n ≤ sz。

<details>
<summary>其他示例</summary>

- `head = [1], n = 1` → `[]`
- `head = [1,2], n = 1` → `[1]`

</details>

## 解题思路

先让快指针多走 n 步，再同步前进。哑节点能把删除头节点也归入一般情形。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/19-ii.json)

## 代码实现

### C++ 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/19-ii.cpp)

```cpp
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        if (!head) return nullptr;

        auto dummy = new ListNode(-1, head);

        ListNode* fast = dummy;

        for (int i = 0; i < n;i++) fast = fast->next;

        ListNode* slow = dummy;

        while(fast->next) {
            fast = fast->next;
            slow = slow->next;
        }

        slow->next = slow->next->next;
        return dummy->next;
    }
};
```

### 早期写法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/19-ii.early.cpp)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        auto dummy = new ListNode(-1);
        dummy->next = head;

        auto fast = dummy, slow = dummy;
        while(n--) fast = fast->next;

        while(fast->next){
            fast = fast->next;
            slow = slow->next;
        }

        slow->next = slow->next->next;
        return dummy->next;
    }
};
```

历史源码　[C++](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/lc-19.cpp)

其他版本　[2021-02-22 的题解](/leetcode/list/19删除链表的倒数第-n-个结点/)

## 复杂度分析

**时间**　`O(L)`。

**额外空间**　`O(1)`。

L 为链表长度。两个指针都只向前走，删除时只改链接。
