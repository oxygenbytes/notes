---
title: "[剑指 Offer 13] 机器人的运动范围"
date: 2021-02-18
path: swordoffer/剑指-offer-13机器人的运动范围
topic: 搜索与回溯
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/13
---

## 题目

[原题 · LCR 130 衣橱整理 ↗](https://leetcode.cn/problems/ji-qi-ren-de-yun-dong-fan-wei-lcof/)

地上有一个 m 行 n 列的方格，机器人从坐标 (0, 0) 出发，每次可以向上下左右移动一格。行、列坐标的数位和相加大于 k 的格子不能进入。机器人能到达多少个格子？

> 输入　`m = 4，n = 5，k = 3`
>
> 输出　`10`
>
> 这张小网格的坐标都只有一位。四行从上到下分别能走到 4、3、2、1 格。

**范围**　1 ≤ n,m ≤ 100，0 ≤ k ≤ 20。

<details>
<summary>其他示例</summary>

- `m = 2, n = 3, k = 1` → `3`
- `m = 3, n = 1, k = 0` → `1`

</details>

## 解题思路

从原点开始只访问数位和符合限制的相邻格子，标记已访问的位置。只统计实际能从原点走到的格子。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/13.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-13.cpp)

```cpp
class Solution {
public:
    int calc(int x, int y){
        int res = 0;
        while(x) res += x % 10, x /= 10;
        while(y) res += y % 10, y /= 10;
        return res;
    }
    int m, n, k;
    int movingCount(int _m, int _n, int _k) {
        result = 0;
        m = _m, n = _n, k = _k;

        vector<vector<bool>> visited(m, vector<bool>(n, false));
        dfs(0, 0, visited);
        return result;
    }
    int result;
    int dx[4] = {-1, 0, 1, 0};
    int dy[4] = {0, 1, 0, -1};
    void dfs(int x, int y, vector<vector<bool>>& visited){
        if(visited[x][y])
            return ;
        if(calc(x, y) > k){
            visited[x][y] = true;
            return ;
        }
        result ++;
        visited[x][y] = true;
        for(int i = 0;i < 4;i++){
            int a = x + dx[i], b = y + dy[i];
            if(a >= 0 && b >= 0 && a < m && b < n){
                dfs(a, b, visited);
            }
        }
    }
};
```

## 复杂度分析

**时间**　`O(mn)`。

**额外空间**　`O(mn)`。

题目范围内数位和计算只需常数次运算，每格至多访问一次。访问表和最深的搜索栈都受网格大小限制。
