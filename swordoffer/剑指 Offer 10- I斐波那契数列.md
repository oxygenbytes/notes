---
title: "[剑指 Offer 10-I] 斐波那契数列"
date: 2021-02-18
path: swordoffer/剑指-offer-10-i斐波那契数列
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
写一个函数，输入 n ，求斐波那契（Fibonacci）数列的第 n 项（即 F(N)）。斐波那契数列的定义如下：

F(0) = 0,   F(1) = 1
F(N) = F(N - 1) + F(N - 2), 其中 N > 1.

斐波那契数列由 0 和 1 开始，之后的斐波那契数就是由之前的两数相加而得出。

答案需要取模 1e9+7（1000000007），如计算初始结果为：1000000008，请返回 1。

示例 1：

输入：n = 2
输出：1

示例 2：

输入：n = 5
输出：5

提示：

0 <= n <= 100

Related Topics 递归
```

## 参考实现

```cpp
/*
* 剑指 Offer 10- I 斐波那契数列
* 2021-02-18 11:30:00
* @author oxygenbytes
*/ 
#include "leetcode.h" 

#include "leetcode.h"

class Solution {
public:
    int fib(int n) {
        if( n == 0) return 0;
        if( n == 1) return 1;
        if( n == 2) return 1;

        int a = 1, b = 1;
        int temp;
        for(int i = 3;i <= n;i++){
            temp = b % (1000000007);
            b = (a + b) % (1000000007);
            a = temp;
        }
        return b;
    }
};

     
```

## JavaScript 解法

```js
var fib = function(n) {
    if (n == 0) return 0;
    if (n == 1 || n == 2) return 1;

    const mod = 1e9 + 7;
    let a = 1, b = 1;

    for (let i = 3;i <= n;i++) {
        let sum = (a + b) % mod;
        a = b, b = sum;
    }
    return b;

};
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-10-I.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-10-I.cpp) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-10-I.js)
