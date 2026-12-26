---
title: "[剑指 Offer 60] n个骰子的点数"
date: 2021-02-18
path: swordoffer/剑指-offer-60n个骰子的点数
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/60
---

## 题目

[原题 · LCR 185 统计结果概率 ↗](https://leetcode.cn/problems/nge-tou-zi-de-dian-shu-lcof/)

把 n 个六面骰子掷在地上，求点数和从 n 到 6n 各自出现的概率，按点数和从小到大返回。每颗骰子的六个面等可能，彼此独立。

> 输入　`n = 2`
>
> 输出　`[1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1] / 36`
>
> 两颗骰子共有 36 种等可能的结果。点数和从 2 到 12，和为 7 的组合最多，有 6 种。

**范围**　1 ≤ n ≤ 11。

## 解题思路

用投出的骰子个数和总点数作状态，枚举最后一颗的六种结果，把前面骰子凑出剩余点数的方法数相加，最后除以所有等可能结果数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/60.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-60.cpp)

```cpp
class Solution {
public:
    vector<double> dicesProbability(int n) {
        vector<vector<int>> dp(n + 1, vector<int>(6 * n + 1, 0));

        dp[0][0] = 1;
        for(int i = 1;i <= n;i++){
            for(int j = 1;j <= 6 * n;j++){
                for(int k = 1; k <= min(6, j);k++){
                    dp[i][j] += dp[i-1][j-k];
                }
            }
        }

        vector<double> ans;
        int sum = 0;
        for(int i = n;i <= 6 * n;i++) sum += dp[n][i];
        for(int i = n;i <= 6 * n;i++) ans.push_back((double)dp[n][i] / sum);
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-60.cpp)

## 复杂度分析

**时间**　`O(n²)`。

**额外空间**　`O(n²)`。

第 i 颗骰子最多有 6i 个点数和，每格尝试六个点数。这里保留了所有行。
