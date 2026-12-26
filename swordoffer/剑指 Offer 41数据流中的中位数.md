---
title: "[剑指 Offer 41] 数据流中的中位数"
date: 2021-02-18
path: swordoffer/剑指-offer-41数据流中的中位数
topic: 堆与优先队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/41
---

## 题目

[原题 · LCR 160 数据流中的中位数 ↗](https://leetcode.cn/problems/shu-ju-liu-zhong-de-zhong-wei-shu-lcof/)

设计一个数据结构，支持不断插入整数，随时取出已读数据的中位数。个数为偶数时，取中间两个数的平均值。示例每插入一个数就查询一次。

> 输入　`nums = [5, 2, 3, 4, 1]`
>
> 输出　`依次得到 [5, 3.5, 3, 3.5, 3]`
>
> 依次插入 5、2，两个中间数的平均值是 3.5。再插入 3，中位数变成 3。

**范围**　最多会对 addNum、findMedian 进行 50000 次调用。

## 解题思路

小顶堆存较大的一半，大顶堆存较小的一半。插入后调整大小和堆顶顺序。奇数个取小顶堆的堆顶，偶数个取两个堆顶的平均值。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/41.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-41.cpp)

```cpp
class MedianFinder {
public:
    priority_queue<int> maxHeap;
    priority_queue<int ,vector<int>, greater<int>> minHeap;

    /** initialize your data structure here. */
    MedianFinder() {

    }

    void addNum(int num) {
        minHeap.push(num);

        if(minHeap.size() > maxHeap.size()  + 1){
            maxHeap.push(minHeap.top());
            minHeap.pop();
        }

        if(maxHeap.size() && maxHeap.top() > minHeap.top()){
            int m = maxHeap.top();
            int n = minHeap.top();

            minHeap.pop();
            minHeap.push(m);
            maxHeap.pop();
            maxHeap.push(n);

        }
    }

    double findMedian() {
        int m = maxHeap.size();
        int n = minHeap.size();

        if(m + n & 1) return minHeap.top();
        else return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};

/**
 * Your MedianFinder object will be instantiated and called as such:
 * MedianFinder* obj = new MedianFinder();
 * obj->addNum(num);
 * double param_2 = obj->findMedian();
 */
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-41.cpp)

## 复杂度分析

**时间**　插入 `O(log(n+1))`。

**额外空间**　`O(n)`。

一次插入需要调整堆，查询只读一到两个堆顶，耗时 `O(1)`。两个堆合计保存已读入的 n 个数。
