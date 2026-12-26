---
title: "[剑指 Offer 65] 不用加减乘除做加法"
date: 2021-02-18
path: swordoffer/剑指-offer-65不用加减乘除做加法
topic: 位运算
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/65
---

## 题目

[原题 · LCR 190 加密运算 ↗](https://leetcode.cn/problems/bu-yong-jia-jian-cheng-chu-zuo-jia-fa-lcof/)

写一个函数，求两个整数之和，要求在函数体内不得使用 “+”、“-”、“*”、“/” 四则运算符号。

> 输入　`a = 7，b = 1`
>
> 输出　`8`
>
> 7 和 1 在最低位相加产生进位，进位一路左移，最后得到 8。

**范围**　a, b 均可能是负数或 0，结果不会溢出 32 位整数。

<details>
<summary>其他示例</summary>

- `a = 1, b = 1` → `2`

</details>

## 解题思路

异或得到不带进位的和，按位与再左移得到进位。把这两个数继续相加，直到进位为零。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/65.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-65.cpp)

```cpp
class Solution {
public:
    int add(int a, int b) {
        int result = 0;
        int carry = 0;
        // + is not allowed to use
        // a + b == result + carry , so if b == 0, a is the ans;
        while(b){
            result = a ^ b;
            // [ref]:https://www.cnblogs.com/grandyang/p/5631814.html
            carry = (a & b & 0x7fffffff) << 1; // LeetCode 自己的编译器比较 strict，不能对负数进行左移，就是说最高位符号位必须要为0，才能左移
            a = result;
            b = carry;
        }
        return a;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-65.cpp)

## 复杂度分析

**时间**　`O(1)`。

**额外空间**　`O(1)`。

整数宽度固定，进位每轮至少左移一位，至多更新 32 轮。
