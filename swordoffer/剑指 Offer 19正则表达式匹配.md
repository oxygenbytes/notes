---
title: "[剑指 Offer 19] 正则表达式匹配"
date: 2021-02-18
path: swordoffer/剑指-offer-19正则表达式匹配
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/19
---

## 题目

[原题 · LCR 137 模糊搜索验证 ↗](https://leetcode.cn/problems/zheng-ze-biao-da-shi-pi-pei-lcof/)

给定字符串 s 和模式 p，判断能否匹配整个字符串。点号匹配任意单个字符，星号表示紧挨着它的前一个元素可以出现零次或多次。

> 输入　`s = "aab"，p = "c*a*b"`
>
> 输出　`true`
>
> c* 可以不取，a* 连续取两个 a，剩下的 b 恰好相同。

**范围**　模式只含小写字母、点号和星号。星号前必须有可匹配的字符，要求匹配整个串。

## 解题思路

用两个前缀的长度作状态。星号可以连同前一个字符一起略过，也可以在字符匹配时消费一个输入字符，保留当前模式。

为什么能把星号那一组直接跳过去？比如 `c*aab` 对 `aab`，第一个字符已经不同了，但 c 可以一次也不取。这里要往前退两个位置，把 c 和星号一起略过。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/19.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-19.cpp)

```cpp
class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size();
        int n = p.size();

        vector<vector<bool>> dp(m+1, vector<bool>(n + 1, false));
        dp[0][0] = true;

        // dp[i][j] = dp[i-1][j-1] if(p[j-1] != '*' && s[i-1] == p[j-1] || p[j-1] == '.')
        // dp[i][j] = dp[i-1][j] if(p[j-1] == '*' && (s[i-1] == p[j-2] || p[j-2] == '.')
        // dp[i][j] == dp[i][j-2] if(p[i-1] == '*' and repeat 0 times)

        for(int i = 0;i <= m;i++){
            for(int j = 1;j <= n;j++){
                if(j > 1 && p[j-1] == '*'){
                    bool a = dp[i][j-2];
                    bool b = i > 0 && dp[i-1][j] && (s[i-1] == p[j-2] || p[j-2] == '.');
                    dp[i][j] = a || b;
                }else{
                    dp[i][j] = i > 0 && dp[i-1][j-1] && (s[i-1]  == p[j-1] || p[j-1] == '.');
                }
            }
        }
        return dp[m][n];
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-19.cpp)

## 复杂度分析

**时间**　`O(mn)`。

**额外空间**　`O(mn)`。

两个串长 m 和 n。每对前缀都对应一个表格位置，只需检查相邻的几个状态。
