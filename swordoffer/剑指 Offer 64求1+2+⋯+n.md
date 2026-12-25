---
title: "[剑指 Offer 64] 求1+2+…+n"
date: 2021-02-18
path: swordoffer/剑指-offer-64求1+2++n
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
求 1+2+...+n ，要求不能使用乘除法、for、while、if、else、switch、case等关键字及条件判断语句（A?B:C）。

示例 1：

输入: n = 3
输出: 6

示例 2：

输入: n = 9
输出: 45

限制：

1 <= n <= 10000
```

## 参考实现

```cpp
/*
* 剑指 Offer 64 求1+2+…+n
* 2021-02-18 11:48:19
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    int sumNums(int n) {
        if(n == 1) return 1;
        else return sumNums((n-1)) + n;
    }
};

     
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-64.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-64.cpp)
