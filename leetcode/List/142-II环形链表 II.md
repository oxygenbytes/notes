---
title: "[142] 环形链表 II"
date: 2021-03-04
path: leetcode/list/142-ii环形链表-ii
topic: 链表
tags:
  - LeetCode
draft: false
visualization: leetcode/142-ii
---

## 题目

[原题 ↗](https://leetcode.cn/problems/linked-list-cycle-ii/)

给定链表头节点，返回第一次进入环的节点。没有环时返回空指针。pos 只用来说明尾节点接回哪里，不能作为函数参数，也不能修改链表。

> 输入　`head = [3, 2, 0, -4]，pos = 1`
>
> 输出　`下标 1 对应的节点（值为 2）`
>
> 尾部连回下标 1，入口是值为 2 的那个节点。返回这个节点本身。

**范围**　链表长度不超过 10⁴，pos 是有效下标或 −1。

## 解题思路

相遇后让一个指针回到头部，两者再以相同速度移动，下一次相遇就是入环点。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/142-ii.json)

## 代码实现

### C++ 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/142-ii.cpp)

```cpp
class Solution {
public:
    ListNode *detectCycle(ListNode *head) {
        if (!head || !head->next) return nullptr;

        ListNode* fast = head;
        ListNode* slow = head;

        while(fast && fast->next) {
            fast = fast->next->next;
            slow = slow->next;

            if ( fast == slow ) {
                ListNode* ptr1 = head;
                ListNode* ptr2 = slow;

                while (ptr1 != ptr2) {
                    ptr1= ptr1->next;
                    ptr2 = ptr2->next;
                }
                return ptr1;
            }
        }

        return nullptr;
    }
};
```

### 早期写法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/142-ii.early.cpp)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
/*

f=2s （快指针每次2步，路程刚好2倍）

f = s + nb (相遇时，刚好多走了n圈）

推出：s = nb

从head结点走到入环点需要走 ： a + nb， 而slow已经走了nb，那么slow再走a步就是入环点了。

如何知道slow刚好走了a步？ 从head开始，和slow指针一起走，相遇时刚好就是a步

走a+nb步一定是在环入口

第一次相遇时慢指针已经走了nb步
*/

class Solution {
public:
    ListNode *detectCycle(ListNode *head) {

        ListNode *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) break;
        }
        if(!fast || !fast->next) return nullptr;
        slow = head;
        while (slow != fast) {
            slow = slow->next;
            fast = fast->next;
        }
        return fast;
    }
};
```

历史源码　[C++](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/lc-142.cpp)

其他版本　[2021-02-27 的题解](/leetcode/list/142环形链表-ii/)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

找相遇点至多走链长加一圈，再同步走到入口。只保存几个指针。
