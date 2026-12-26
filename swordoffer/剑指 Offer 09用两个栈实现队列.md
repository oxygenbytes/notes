---
title: "[剑指 Offer 09] 用两个栈实现队列"
date: 2021-02-18
path: swordoffer/剑指-offer-09用两个栈实现队列
topic: 栈与队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/09
---

## 题目

[原题 · LCR 125 图书整理 II ↗](https://leetcode.cn/problems/yong-liang-ge-zhan-shi-xian-dui-lie-lcof/)

用两个栈实现一个队列。appendTail 在队尾插入一个整数，deleteHead 删除并返回队首元素，队列为空时返回 −1。

> 输入　`appendTail(1) → appendTail(2) → deleteHead() → appendTail(3) → deleteHead()`
>
> 输出　`deleteHead() = 1，deleteHead() = 2`
>
> 先放进去的 1 先出队。后来加入的 3 要等 2 出队后才能取到。

**范围**　1 ≤ values ≤ 10000，最多会对 appendTail、deleteHead 进行 10000 次调用。

## 解题思路

新值压入输入栈。取队头时，只有输出栈为空才把输入栈全部倒过去，原来最早压入的值就到了栈顶。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/09.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-09.cpp)

```cpp
class CQueue {
public:
    stack<int> stk;
    stack<int> cache;

    CQueue() {

    }
    void cp(stack<int>& a, stack<int>& b){
        while(a.size())
            b.push(a.top()),a.pop();
    }
    void appendTail(int value) {
        stk.push(value);
    }

    int deleteHead() {
        if(cache.empty() && stk.empty()) return -1;
        if(!cache.empty()){
            int result = cache.top();
            cache.pop();
            return result;
        }else{
            cp(stk, cache);
            int result = cache.top();
            cache.pop();
            return result;
        }

    }
};

/**
 * Your CQueue object will be instantiated and called as such:
 * CQueue* obj = new CQueue();
 * obj->appendTail(value);
 * int param_2 = obj->deleteHead();
 */
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-09.cpp)

## 复杂度分析

**时间**　均摊 `O(1)`。

**额外空间**　`O(n)`。

每个元素只从输入栈搬到输出栈一次。单次搬运可能花 `O(n)`，平摊到每个操作是常数时间。两个栈合计存 n 项。
