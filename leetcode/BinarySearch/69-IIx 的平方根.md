---
title: "[69] x 的平方根"
date: 2021-06-12
path: leetcode/binarysearch/69-iix-的平方根-
topic: 二分查找
tags:
  - LeetCode
draft: false
visualization: leetcode/69-ii
---

## 题目

[原题 ↗](https://leetcode.cn/problems/sqrtx/)

实现 int sqrt(int x) 函数。

计算并返回 x 的平方根，其中 x 是非负整数。

由于返回类型是整数，结果只保留整数的部分，小数部分将被舍去。

> 输入　`x = 16`
>
> 输出　`4`
>
> 4 的平方刚好是 16，再大一位就超过了。

**范围**　0 ≤ x ≤ 2³¹ − 1，结果向下取整。

<details>
<summary>其他示例</summary>

- `4` → `2`
- `8` → `2`

</details>

## 解题思路

找平方不超过 x 的最大整数。用除法比较可以避免乘法溢出，向上取中点能让只剩两个候选时区间仍然缩小。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/69-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/69-ii.cpp)

```cpp
class Solution {
public:
    int mySqrt(int x) {
        int left = 0, right = x;
        while(left < right){
            int mid = left + (right - left + 1LL) / 2;
            if(mid <= x / mid) left = mid;
            else right =  mid - 1;
        }
        return left;
    }
};
```

历史源码　[C++](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/lc-69.cpp)

其他版本　[2021-02-26 的题解](/leetcode/69x-的平方根/)

## 复杂度分析

**时间**　`O(log x)`。

**额外空间**　`O(1)`。

在整数范围内二分，每轮缩小一半，只维护边界和中点。x 为 0 或 1 时可直接返回。
