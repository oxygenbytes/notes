---
title: "[28] 实现 strStr()"
date: 2021-06-11
path: leetcode/28实现-strstr-
topic: 字符串
tags:
  - LeetCode
draft: false
visualization: leetcode/28
---

## 题目

[原题 ↗](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/)

实现 strStr()。在字符串 haystack 中找到 needle 第一次出现的位置，返回从 0 开始的下标。找不到返回 −1，按这版题意，空模式串返回 0。

> 输入　`text = "abababca"，pattern = "ababca"`
>
> 输出　`2`
>
> 开头的 abab 已经匹配，接下来 a 和 c 不同。保留后缀 ab，从下标 2 接着匹配。

**范围**　0 ≤ haystack.length, needle.length ≤ 5 × 10⁴，haystack 和 needle 仅由小写英文字符组成。

<details>
<summary>其他示例</summary>

- `haystack = "hello", needle = "ll"` → `2`
- `haystack = "aaaaa", needle = "bba"` → `-1`
- `haystack = "", needle = ""` → `0`

</details>

## 解题思路

先求模式每个前缀的最长相等真前后缀。匹配失败时沿这个表回退模式指针，文本指针不需要回头。

文本已经匹配了 `abab`。失配时，末尾的 `ab` 刚好也是模式串开头的 `ab`，这两位可以不用再比。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/28.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/28.cpp)

```cpp
class Solution {
public:
    int strStr(string haystack, string needle) {
        int m = haystack.size();
        int n = needle.size();

        if(!n) return 0;
        vector<int> next(n);
        next[0] = -1;
        int j = -1;
        // next[i]是子串s[0..i]的最长相等前后缀的前缀最后一位的坐标
        for (int i = 1; i < n; i++) {
            while (j > -1 && needle[i] != needle[j + 1]) j = next[j];
            if (needle[i] == needle[j + 1]) j++;
            next[i] = j;
        }

        j = -1;
        for(int i = 0;i < m;i++){
          while(j > -1 && haystack[i] != needle[j+1]) j = next[j];
          if(haystack[i] == needle[j+1]) j++;
          if(j == n - 1)
            return i - n + 1;
        }
        return -1;
    }
};
```

## 复杂度分析

**时间**　`O(m+n)`。

**额外空间**　`O(m)`。

模式长 m，文本长 n。建表和查找时，模式指针回退的总步数不会超过前进的总步数。前缀表有 m 项。
