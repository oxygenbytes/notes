---
title: "[剑指 Offer 62] 圆圈中最后剩下的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-62圆圈中最后剩下的数字
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
0,1,···,n-1这n个数字排成一个圆圈，从数字0开始，每次从这个圆圈里删除第m个数字（删除后从下一个数字开始计数）。求出这个圆圈里剩下的最后一个数字。

例如，0、1、2、3、4这5个数字组成一个圆圈，从数字0开始每次删除第3个数字，则删除的前4个数字依次是2、0、4、1，因此最后剩下的数字是3。

示例 1：

输入: n = 5, m = 3
输出: 3

示例 2：

输入: n = 10, m = 17
输出: 2

限制：

1 <= n <= 10^5
1 <= m <= 10^6
```

## 参考实现

```cpp
/*
* 剑指 Offer 62 圆圈中最后剩下的数字
* 2021-02-18 11:47:52
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    int lastRemaining(int n, int m) {
        if(!n) return 0;
        return (lastRemaining(n-1, m) + m) % n;
    }
};

     
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-62.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-62.cpp)
