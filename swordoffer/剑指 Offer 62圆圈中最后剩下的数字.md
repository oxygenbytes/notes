---
title: "[剑指 Offer 62] 圆圈中最后剩下的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-62圆圈中最后剩下的数字
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/62
---

## 题目

[原题 · LCR 187 破冰游戏 ↗](https://leetcode.cn/problems/yuan-quan-zhong-zui-hou-sheng-xia-de-shu-zi-lcof/)

0,1,···,n-1这n个数字排成一个圆圈，从数字0开始，每次从这个圆圈里删除第m个数字（删除后从下一个数字开始计数）。求出这个圆圈里剩下的最后一个数字。

> 输入　`n = 5，m = 3`
>
> 输出　`3`
>
> 从 0 开始数，依次删掉 2、0、4、1，最后剩下 3。

**范围**　1 ≤ n ≤ 10⁵，1 ≤ m ≤ 10⁶。

<details>
<summary>其他示例</summary>

- `n = 10, m = 17` → `2`

</details>

## 解题思路

只剩一个人时下标为 0。每恢复一个人，就把幸存位置向后移 m 位，再对当前人数取余，逐层还原原始下标。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/62.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-62.cpp)

```cpp
class Solution {
public:
    int lastRemaining(int n, int m) {
        if(!n) return 0;
        return (lastRemaining(n-1, m) + m) % n;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-62.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

每层人数减少 1，返回时只做加法和取模。递归直到人数为 0，栈深随 n 增长。
