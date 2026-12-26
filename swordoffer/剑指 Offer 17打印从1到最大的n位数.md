---
title: "[剑指 Offer 17] 打印从1到最大的n位数"
date: 2021-02-18
path: swordoffer/剑指-offer-17打印从1到最大的n位数
topic: 搜索与回溯
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/17
---

## 题目

[原题 · LCR 135 报数 ↗](https://leetcode.cn/problems/da-yin-cong-1dao-zui-da-de-nwei-shu-lcof/)

输入数字 n，按顺序打印出从 1 到最大的 n 位十进制数。比如输入 3，则打印出 1、2、3 一直到最大的 3 位数 999。

> 输入　`n = 1`
>
> 输出　`[1, 2, 3, 4, 5, 6, 7, 8, 9]`
>
> 最多一位的正整数从 1 开始，到 9 结束。

**范围**　n 为正整数，结果从 1 到 10ⁿ − 1，按原题约定用数组返回。

## 解题思路

先连乘 n 次 10 得到第一个超出位数的数。从 1 开始依次加入结果，在这个上界前停下。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/17.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-17.cpp)

```cpp
class Solution {
public:
    vector<int> printNumbers(int n) {
        vector<int> ans;
        int pos = 1;
        for(int i = 1;i <= n;i++)
            pos *= 10;
        for(int i = 1;i < pos;i++)
            ans.push_back(i);
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-17.cpp)

## 复杂度分析

**时间**　`O(10ⁿ)`。

**额外空间**　`O(1)`。

要输出 10ⁿ − 1 个数，逐个追加。除去结果数组，只需上界和计数器。
