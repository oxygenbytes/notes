---
title: "[剑指 Offer 14-I] 剪绳子"
date: 2021-02-18
path: swordoffer/剑指-offer-14-i剪绳子
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
给你一根长度为 n 的绳子，请把绳子剪成整数长度的 m 段（m、n都是整数，n>1并且m>1），每段绳子的长度记为 k[0],k[1]...k[m-1] 。
请问 k[0]*k[1]*...*k[m-1] 可能的最大乘积是多少？例如，当绳子的长度是8时，我们把它剪成长度分别为2、3、3的三段，此时得到的最大乘积是18
。

示例 1：

输入: 2
输出: 1
解释: 2 = 1 + 1, 1 × 1 = 1

示例 2:

输入: 10
输出: 36
解释: 10 = 3 + 3 + 4, 3 × 3 × 4 = 36

提示：

2 <= n <= 58

注意：本题与主站 343 题相同：https://leetcode-cn.com/problems/integer-break/
Related Topics 数学 动态规划
```

## 参考实现

```cpp
/*
* 剑指 Offer 14- I 剪绳子
* 2021-02-18 11:31:30
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    int cuttingRope(int length) {
        if(length > 58 || length < 2)
            return 0;
        // if length > 6 result(length) = result(length - 3) * 3;
        if(length == 2) return 1;
        if(length == 3) return 2;
        if(length == 4) return 4;
        if(length == 5) return 6;
        if(length == 6) return 9;
        return cuttingRope(length-3) * 3;
    }
};

     
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-14-I.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-14-I.cpp)
