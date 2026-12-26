---
title: "[剑指 Offer 16] 数值的整数次方"
date: 2021-02-18
path: swordoffer/剑指-offer-16数值的整数次方
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/16
---

## 题目

[原题 · LCR 134 Pow(x, n) ↗](https://leetcode.cn/problems/shu-zhi-de-zheng-shu-ci-fang-lcof/)

实现函数double Power(double base, int exponent)，求base的exponent次方。不得使用库函数，同时不需要考虑大数问题。

> 输入　`x = 2，n = 10`
>
> 输出　`1024`
>
> 10 写成二进制是 1010，取 2 的二次方和八次方相乘，得到 1024。

**范围**　指数为 32 位有符号整数，底数为 0 时不取负指数。

<details>
<summary>其他示例</summary>

- `2.00000, 10` → `1024.00000`
- `2.10000, 3` → `9.26100`
- `2.00000, -2` → `0.25000`

</details>

## 解题思路

把指数写成二进制。每次底数平方，指数右移，移走的位是 1 才把当前底数乘进答案。负指数最后取倒数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/16.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/16.cpp)

```cpp
class Solution {
public:
    double myPow(double x, int n) {
        double ans = 1;
        long long b = abs(static_cast<long long>(n));
        while(b){
            if(b & 1) ans = ans * x;
            x = x * x;
            b >>= 1;
        }
        if(n < 0) ans = 1 / ans;
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-16.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-16.cpp)

## 复杂度分析

**时间**　`O(log(|n|+1))`。

**额外空间**　`O(1)`。

指数每次右移一位，底数随之平方，只用几个数保存累积结果和剩余指数。
