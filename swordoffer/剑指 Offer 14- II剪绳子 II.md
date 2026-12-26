---
title: "[剑指 Offer 14-II] 剪绳子 II"
date: 2021-02-18
path: swordoffer/剑指-offer-14-ii剪绳子-ii
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/14-ii
---

## 题目

[原题 · LCR 132 砍竹子 II ↗](https://leetcode.cn/problems/jian-sheng-zi-ii-lcof/)

给你一根长度为 n 的绳子，剪成至少两段，每段长度都是正整数。先求出最大的长度乘积，再把结果对 1000000007 取余。

> 输入　`n = 10`
>
> 输出　`36`
>
> 先取两段 3，剩下 4 拆成两个 2，得到 3 × 3 × 2 × 2。

**范围**　2 ≤ n ≤ 1000。

<details>
<summary>其他示例</summary>

- `2` → `1`

</details>

## 解题思路

优先分成长度 3 的段。余 1 时把一个 3 和 1 换成两个 2，余 2 时单独保留。确定段数后，用快速幂求乘积并取模。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/14-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-14-II.cpp)

```cpp
class Solution {
public:
    int cuttingRope(int length) {
        if(length < 2)
            return 0;
        // if length > 6 result(length) = result(length - 3) * 3;
        if(length == 2) return 1;
        if(length == 3) return 2;
        if(length == 4) return 4;
        int numOf3 = length / 3;
        int numOf2 = 0;
        if (length % 3 == 1) {
            numOf3--;
            numOf2 = 2;
        }
        if(length % 3 == 2){
            numOf2 = 1;
        }
        return (long long)qmi(2, numOf2) * qmi(3, numOf3) % mod;
    }
    int mod = 1e9 + 7;
    int qmi(int a, int b){
        int result = 1 % mod;
        while(b){
            if(b & 1) result = (long long) result * a % mod;
            a = (long long) a * a % mod;
            b >>= 1;
        }
        return result;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-14-II.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

循环每轮减去 3，乘完就取模，不需要存每一段的长度。
