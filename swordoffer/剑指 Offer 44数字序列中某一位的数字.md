---
title: "[剑指 Offer 44] 数字序列中某一位的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-44数字序列中某一位的数字
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/44
---

## 题目

[原题 · LCR 163 找到第 k 位数字 ↗](https://leetcode.cn/problems/shu-zi-xu-lie-zhong-mou-yi-wei-de-shu-zi-lcof/)

数字以0123456789101112131415…的格式序列化到一个字符序列中。在这个序列中，第5位（从下标0开始计数）是5，第13位是1，第19位是4，等等。

请写一个函数，求任意第n位对应的数字。

> 输入　`n = 10`
>
> 输出　`1`
>
> 下标从 0 算起，0 到 9 占了前十个位置。下标 10 正好是数字 10 的首位。

**范围**　0 ≤ n < 2³¹。

<details>
<summary>其他示例</summary>

- `n = 3` → `3`
- `n = 11` → `0`

</details>

## 解题思路

先扣掉位数较少的整段，再用剩余位置除以当前位数，定位到具体的整数。余数决定取这个整数的哪一位。

下标从 0 开始，数字 0 占了第 0 位，代码从数字 1 开始计数。下标 13 扣掉 1 到 9，还剩 4，表示两位数这一段的第 4 个字符。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/44.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-44.cpp)

```cpp
class Solution {
public:
    int findNthDigit(int n) {
        int digit = 1;
        long long s = 9, base = 1;

        while(n > digit * s) {
            n -= digit * s;
            digit++;
            s *= 10;
            base *= 10;
            // cout<<digit<<" "<<s<<" "<<base<<endl;
        }

        int number = base + (n-1) / digit;
        int r = n % digit ? n % digit : digit;
        //cout<<number<<endl;
        for(int j = 0;j < digit - r;j++) number /= 10;
        return number % 10;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-44.cpp)

## 复杂度分析

**时间**　`O(log(n+1))`。

**额外空间**　`O(1)`。

每次扣除一整段相同位数的数字，定位后逐位截取，只需少量计数器。
