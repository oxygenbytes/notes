---
title: "[剑指 Offer 29] 顺时针打印矩阵"
date: 2021-02-18
path: swordoffer/剑指-offer-29顺时针打印矩阵
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/29
---

## 题目

[原题 · LCR 146 螺旋遍历二维数组 ↗](https://leetcode.cn/problems/shun-shi-zhen-da-yin-ju-zhen-lcof/)

输入一个矩阵，按照从外向里以顺时针的顺序依次打印出每一个数字。

> 输入　`grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`
>
> 输出　`[1, 2, 3, 6, 9, 8, 7, 4, 5]`
>
> 先绕外圈走完 1、2、3、6、9、8、7、4，最后进入中间的 5。

**范围**　0 ≤ matrix.length ≤ 100，0 ≤ matrix[i].length ≤ 100。

<details>
<summary>其他示例</summary>

- `matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]` → `[1,2,3,4,8,12,11,10,9,5,6,7]`

</details>

## 解题思路

从左上角向右走。下一个位置越界或已经访问过时，顺时针换方向，直到收集完所有元素。

只看有没有越界还不够。走完一圈再向上时，前面虽然还在矩阵里，却是起点，得向右转进下一圈。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/29.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-29.cpp)

```cpp
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        int dx[] = {-1, 0 ,1, 0}, dy[] = {0, 1, 0, -1};

        vector<int> ans;
        int m = matrix.size();
        if(!m) return ans;
        int n = matrix[0].size();
        if(!n) return ans;

        vector<vector<bool>> vis(m, vector<bool>(n, false));

        int x = 0, y = 0, d =1;

        for(int i = 0;i < n * m;i++){
            ans.push_back(matrix[x][y]);
            vis[x][y] = true;
            int a = x + dx[d];
            int b = y + dy[d];

            if(a < 0 || a >= m || b < 0 || b >= n || vis[a][b]){
                d = (d + 1) % 4;
                a = x + dx[d];
                b = y + dy[d];
            }
            x = a, y = b;
        }
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-29.cpp)

## 复杂度分析

**时间**　`O(mn)`。

**额外空间**　`O(mn)`。

每格只走一次，另外用一张同样大小的表标记走过的位置。
