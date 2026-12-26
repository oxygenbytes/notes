---
title: "[剑指 Offer 30] 包含min函数的栈"
date: 2021-02-18
path: swordoffer/剑指-offer-30包含min函数的栈
topic: 栈与队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/30
---

## 题目

[原题 · LCR 147 最小栈 ↗](https://leetcode.cn/problems/bao-han-minhan-shu-de-zhan-lcof/)

定义一个栈，实现 push、pop、top 和 min。min 返回当前栈中的最小值，所有操作都要求在常数时间内完成。

> 输入　`push(3) → push(1) → push(2) → pop() → min()`
>
> 输出　`min() = 1`
>
> 2 出栈后，剩下 3 和 1。栈顶和最小值恰好都是 1。

**范围**　各函数的调用总次数不超过 20000 次。

## 解题思路

主栈照常压入，辅助栈只在新值不大于当前最小值时压入。相同的最小值也要保留，弹出一个后另一个仍然有效。

图解把出栈的值也显示出来，方便看最小值有没有变化。代码里的 `pop()` 只删除栈顶，不返回这个值。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/30.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-30.cpp)

```cpp
class MinStack {
public:
    stack<int> stk;
    stack<int> cache;

    /** initialize your data structure here. */
    MinStack() {

    }

    void push(int x) {
        stk.push(x);
        if(cache.empty() || cache.top() >= x) cache.push(x);
    }

    void pop() {
        if(stk.empty()) return ;
        if(stk.top() == cache.top()){
            cache.pop();
        }
        stk.pop();
    }

    int top() {
        return stk.empty() ? 0 : stk.top();
    }

    int min() {
        return cache.empty() ? 0 : cache.top();
    }
};

/**
 * Your MinStack object will be instantiated and called as such:
 * MinStack* obj = new MinStack();
 * obj->push(x);
 * obj->pop();
 * int param_3 = obj->top();
 * int param_4 = obj->min();
 */
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-30.cpp)

## 复杂度分析

**时间**　`O(1)`。

**额外空间**　`O(n)`。

每次操作只检查两个栈顶。连续压入递减的数时，辅助栈也要存 n 项。
