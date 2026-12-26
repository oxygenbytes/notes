---
title: "[剑指 Offer 46] 把数字翻译成字符串"
date: 2021-02-18
path: swordoffer/剑指-offer-46把数字翻译成字符串
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/46
---

## 题目

[原题 · LCR 165 解密数字 ↗](https://leetcode.cn/problems/ba-shu-zi-fan-yi-cheng-zi-fu-chuan-lcof/)

给定一个数字，我们按照如下规则把它翻译为字符串：0 翻译成 “a”，1 翻译成 “b”，……，11 翻译成 “l”，……，25 翻译成 “z”。一个数字可能有多个翻译。请编程实现一个函数，用来计算一个数字有多少种不同的翻译方法。

> 输入　`num = 12258`
>
> 输出　`5`
>
> 可以连读的两位有 12、22 和 25。12 和 25 还能一起取，加上全部单读，共 5 种。

**范围**　0 ≤ num < 2³¹。

## 解题思路

每一位都可以单独翻译。最后两位组成 10 到 25 之间的数时，还可以一起翻译，这时再加上去掉两位后的方法数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/46.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-46.cpp)

```cpp
class Solution {
public:
    int translateNum(int num) {
        string str = to_string(num);
        int n = str.size();

        vector<int> dp(n+1, 0);
        dp[0] = 1;
        dp[1] = 1;

        for(int i = 2;i <= n;i++){
            dp[i] = dp[i-1];
            int t = str[i-1] - '0' + (str[i-2] - '0') * 10;
            if(t >= 10 && t <= 25) dp[i] += dp[i-2];
        }
        return dp[n];
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-46.cpp)

## 复杂度分析

**时间**　`O(d)`。

**额外空间**　`O(d)`。

d 为十进制位数。逐位检查末两位，每个位置保留一个方案数。
