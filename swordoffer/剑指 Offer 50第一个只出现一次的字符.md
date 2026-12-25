---
title: "[剑指 Offer 50] 第一个只出现一次的字符"
date: 2021-02-18
path: swordoffer/剑指-offer-50第一个只出现一次的字符
topic: 哈希表
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
在字符串 s 中找出第一个只出现一次的字符。如果没有，返回一个单空格。 s 只包含小写字母。

示例:

s = "abaccdeff"
返回 "b"

s = ""
返回 " "

限制：

0 <= s 的长度 <= 50000
Related Topics 哈希表
```

## 参考实现

```cpp
/*
* 剑指 Offer 50 第一个只出现一次的字符
* 2021-02-18 11:43:19
* @author oxygenbytes
*/ 
#include "leetcode.h" 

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

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-50.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-50.cpp)
