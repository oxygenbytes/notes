---
title: "[剑指 Offer 47] 礼物的最大价值"
date: 2021-02-18
path: swordoffer/剑指-offer-47礼物的最大价值
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/47
---

## 题目

[原题 · LCR 166 珠宝的最高价值 ↗](https://leetcode.cn/problems/li-wu-de-zui-da-jie-zhi-lcof/)

在一个 m*n 的棋盘的每一格都放有一个礼物，每个礼物都有一定的价值（价值大于 0）。你可以从棋盘的左上角开始拿格子里的礼物，并每次向右或者向下移动一格、直到达棋盘的右下角。给定一个棋盘及其上面的礼物的价值，请计算你最多能拿到多少价值的礼物？

> 输入　`grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]`
>
> 输出　`12`
>
> 沿着 1、3、5、2、1 走到右下角，能拿到总价值 12。

**范围**　0 < grid.length ≤ 200，0 < grid[0].length ≤ 200。

## 解题思路

到达某格只能从上方或左边来。比较两条路径已经拿到的礼物总值，取较大的，再加当前格的值。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/47.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-47.cpp)

```cpp
class Solution {
public:
    int maxValue(vector<vector<int>>& grid) {
        int m = grid.size();
        int n = grid[0].size();

        vector<vector<int>> dp(m+1, vector<int>(n+1, 0));

        for(int i = 1;i <= m;i++){
            for(int j = 1;j <= n;j++){
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]) + grid[i-1][j-1];
            }
        }
        return dp.back().back();
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-47.cpp)

## 复杂度分析

**时间**　`O(mn)`。

**额外空间**　`O(mn)`。

每个格子只比较上方和左方两条路，二维表存下到各格的最大值。
