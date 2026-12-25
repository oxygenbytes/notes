---
title: "[剑指 Offer 52] 两个链表的第一个公共节点"
date: 2021-02-18
path: swordoffer/剑指-offer-52两个链表的第一个公共节点
topic: 链表
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
输入两个链表，找出它们的第一个公共节点。

如下面的两个链表：

在节点 c1 开始相交。

示例 1：

输入：intersectVal = 8, listA = [4,1,8,4,5], listB = [5,0,1,8,4,5], skipA = 2, s
kipB = 3
输出：Reference of the node with value = 8
输入解释：相交节点的值为 8 （注意，如果两个列表相交则不能为 0）。从各自的表头开始算起，链表 A 为 [4,1,8,4,5]，链表 B 为 [5,0,1
,8,4,5]。在 A 中，相交节点前有 2 个节点；在 B 中，相交节点前有 3 个节点。

示例 2：

输入：intersectVal = 2, listA = [0,9,1,2,4], listB = [3,2,4], skipA = 3, skipB =
1
输出：Reference of the node with value = 2
输入解释：相交节点的值为 2 （注意，如果两个列表相交则不能为 0）。从各自的表头开始算起，链表 A 为 [0,9,1,2,4]，链表 B 为 [3,2,4
]。在 A 中，相交节点前有 3 个节点；在 B 中，相交节点前有 1 个节点。

示例 3：

输入：intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2
输出：null
输入解释：从各自的表头开始算起，链表 A 为 [2,6,4]，链表 B 为 [1,5]。由于这两个链表不相交，所以 intersectVal 必须为 0，而
skipA 和 skipB 可以是任意值。
解释：这两个链表不相交，因此返回 null。

注意：

如果两个链表没有交点，返回 null.
在返回结果后，两个链表仍须保持原有的结构。
可假定整个链表结构中没有循环。
程序尽量满足 O(n) 时间复杂度，且仅用 O(1) 内存。
本题与主站 160 题相同：https://leetcode-cn.com/problems/intersection-of-two-linked-lis
ts/

Related Topics 链表
```

## 参考实现

```cpp
/*
* 剑指 Offer 52 两个链表的第一个公共节点
* 2021-02-18 11:43:49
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

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-52.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-52.cpp)
