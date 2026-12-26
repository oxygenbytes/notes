---
title: "[剑指 Offer 10-II] 青蛙跳台阶问题"
date: 2021-02-18
path: swordoffer/剑指-offer-10-ii青蛙跳台阶问题
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/10-ii
---

## 题目

[原题 · LCR 127 跳跃训练 ↗](https://leetcode.cn/problems/qing-wa-tiao-tai-jie-wen-ti-lcof/)

一只青蛙一次可以跳上 1 级台阶，也可以跳上 2 级台阶。求跳上 n 级台阶一共有多少种跳法，结果对 1000000007 取余。

> 输入　`n = 4`
>
> 输出　`5`
>
> 最后跳一级有 3 种走法，最后跳两级有 2 种，合起来是 5 种。

**范围**　0 ≤ n ≤ 100。

<details>
<summary>其他示例</summary>

- `n = 2` → `2`
- `n = 7` → `21`
- `n = 0` → `1`

</details>

## 解题思路

最后一次只能跨一级或两级，分别来自前一级和前两级，把两种走法相加。只保留最近两项即可。每次相加后对 1000000007 取余。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/10-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-10-II.cpp)

```cpp
class Solution {
public:
    int mod = 1e9 + 7;
    int numWays(int n) {
        if(n == 0) return 1;
        if(n == 1) return 1;
        if(n == 2) return 2;

        int a  = 1, b = 2;
        int temp;
        for(int i = 3;i <= n;i++){
            temp = b % mod ;
            b = (a + b) % mod;
            a = temp;
        }
        return b;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-10-II.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

从低到高逐级相加，只保留最近两级的方案数。
