---
title: "[剑指 Offer 50] 第一个只出现一次的字符"
date: 2021-02-18
path: swordoffer/剑指-offer-50第一个只出现一次的字符
topic: 哈希表
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/50
---

## 题目

[原题 · LCR 169 招式拆解 II ↗](https://leetcode.cn/problems/di-yi-ge-zhi-chu-xian-yi-ci-de-zi-fu-lcof/)

在字符串 s 中找出第一个只出现一次的字符。如果没有，返回一个单空格。 s 只包含小写字母。

> 输入　`s = "abaccdeff"`
>
> 输出　`"b"`
>
> a 出现了两次。b 和 d 都只出现一次，按原串顺序先读到 b。

**范围**　0 ≤ s 的长度 ≤ 50000。

## 解题思路

第一遍统计每个字符出现几次，第二遍按原串顺序检查，遇到第一个计数为 1 的字符就返回。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/50.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-50.cpp)

```cpp
class Solution {
public:
    char firstUniqChar(string s) {
        unordered_map<char, int> mp;
        for(auto x : s) mp[x]++;

        for(auto x : s)
            if(mp[x] == 1) return x;
        return ' ';
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-50.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

计数和查找各扫一遍，题中字符集只含小写英文字母，表的大小有固定上限。
