---
title: "[剑指 Offer 58-II] 左旋转字符串"
date: 2021-02-18
path: swordoffer/剑指-offer-58-ii左旋转字符串
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/58-ii
---

## 题目

[原题 · LCR 182 动态口令 ↗](https://leetcode.cn/problems/zuo-xuan-zhuan-zi-fu-chuan-lcof/)

把字符串 s 前面的 n 个字符移到末尾，返回左旋转后的字符串。字符之间的相对顺序保持不变。

> 输入　`s = "abcdefg"，n = 2`
>
> 输出　`"cdefgab"`
>
> 开头的 ab 移到末尾，剩下的 cdefg 依次往前补。

**范围**　1 ≤ n < s.length ≤ 10000。

<details>
<summary>其他示例</summary>

- `s = "lrloseumgh", k = 6` → `"umghlrlose"`

</details>

## 解题思路

把原字符串接到自身后面。从下标 n 开始截取原串长度的字符，越过原来末尾的部分自然接回开头。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/58-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-58-II.cpp)

```cpp
class Solution {
public:
    string reverseLeftWords(string s, int n) {
        int len = s.size();

        string temp = s + s;
        return temp.substr(n, len);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-58-II.cpp)

## 复杂度分析

**时间**　`O(L)`。

**额外空间**　`O(L)`。

串长 L，拼接得到长度 2L 的临时串，再从偏移位置截取 L 个字符。
