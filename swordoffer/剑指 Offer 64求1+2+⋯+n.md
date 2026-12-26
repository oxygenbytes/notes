---
title: "[剑指 Offer 64] 求1+2+…+n"
date: 2021-02-18
path: swordoffer/剑指-offer-64求1+2++n
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/64
---

## 题目

[原题 · LCR 189 设计机械累加器 ↗](https://leetcode.cn/problems/qiu-12n-lcof/)

求 1+2+...+n，要求不能使用乘除法、for、while、if、else、switch、case等关键字及条件判断语句（A?B:C）。

> 输入　`n = 5`
>
> 输出　`15`
>
> 5 加上前四项的和 10，结果为 15。递归到 0 时短路。

**范围**　1 ≤ n ≤ 10000。

<details>
<summary>其他示例</summary>

- `n = 3` → `6`
- `n = 9` → `45`

</details>

## 解题思路

利用逻辑与的短路规则。当 n 为 0 时不再递归，否则累加前 n−1 项的和，逐层返回。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/64.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/64.cpp)

```cpp
class Solution {
public:
    int sumNums(int n) {
        n && (n += sumNums(n - 1));
        return n;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-64.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-64.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

从 n 到 0 每层只加一次，函数调用栈要保留 n 层。
