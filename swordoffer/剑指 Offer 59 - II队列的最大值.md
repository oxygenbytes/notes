---
title: "[剑指 Offer 59-II] 队列的最大值"
date: 2021-02-18
path: swordoffer/剑指-offer-59-ii队列的最大值
topic: 栈与队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/59-ii
---

## 题目

[原题 · LCR 184 设计自助结算系统 ↗](https://leetcode.cn/problems/dui-lie-de-zui-da-zhi-lcof/)

定义一个队列，实现 push_back、pop_front 和 max_value，分别用于入队、出队和读取最大值。要求各操作的均摊时间都是常数。队列为空时，后两个操作返回 −1。

> 输入　`push_back(3) → push_back(3) → push_back(2) → pop_front() → max_value()`
>
> 输出　`pop_front() = 3，max_value() = 3`
>
> 连续入队两个 3 和一个 2，出队一个 3 后，另一个 3 仍然是最大值。

**范围**　最多操作 10⁴ 次，入队值在 1 到 10⁵ 之间。

## 解题思路

普通队列保存入队顺序，另用双端队列保存递减的最大值候选。新数淘汰队尾更小的数，出队时只在两边队头相同时同步弹出。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/59-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-59-II.cpp)

```cpp
class MaxQueue {
public:
    queue<int> q;
    deque<int> dq;

    MaxQueue() {

    }

    int max_value() {
        if(dq.empty()) return -1;
        else return dq.front();
    }

    void push_back(int value) {
        q.push(value);
        while(!dq.empty() && dq.back() < value){
            dq.pop_back();
        }
        dq.push_back(value);
    }

    int pop_front() {
        int t = -1;
        if(!q.empty()) t = q.front(), q.pop();
        if(!dq.empty() && dq.front() == t) dq.pop_front();
        return t;
    }
};

/**
 * Your MaxQueue object will be instantiated and called as such:
 * MaxQueue* obj = new MaxQueue();
 * int param_1 = obj->max_value();
 * obj->push_back(value);
 * int param_3 = obj->pop_front();
 */
```

## 复杂度分析

**时间**　均摊 `O(1)`。

**额外空间**　`O(n)`。

每项只在两个队列中各进出一次。单次入队可能移除多个候选，平摊后每项常数次操作。
