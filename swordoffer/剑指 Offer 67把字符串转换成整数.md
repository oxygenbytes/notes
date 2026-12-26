---
title: "[剑指 Offer 67] 把字符串转换成整数"
date: 2021-02-18
path: swordoffer/剑指-offer-67把字符串转换成整数
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/67
---

## 题目

[原题 · LCR 192 把字符串转换成整数 (atoi) ↗](https://leetcode.cn/problems/ba-zi-fu-chuan-zhuan-huan-cheng-zheng-shu-lcof/)

写一个函数 StrToInt，把字符串转换为整数。去掉开头的空格，读入可选的正负号，再连续读取数字。遇到其他字符就停止，没读到数字时返回 0，溢出时取 32 位有符号整数的对应边界。

> 输入　`s = " -42x7"`
>
> 输出　`-42`
>
> 先读负号，再读 4 和 2。碰到 x 就停止，末尾的 7 不会再读。

**范围**　整数范围为 −2³¹ 到 2³¹ − 1。

<details>
<summary>其他示例</summary>

- `"42"` → `42`
- `"   -42"` → `-42`
- `"4193 with words"` → `4193`
- `"words and 987"` → `0`
- `"-91283472332"` → `-2147483648`

</details>

## 解题思路

跳过前导空格，单独记住符号，再把连续的数字逐位累加。遇到非数字就停，超出 32 位范围时返回相应边界。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/67.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-67.cpp)

```cpp
class Solution {
public:
    // 测试用例很变态，慢慢调试
    int strToInt(string str) {
        if(str.empty()) return 0;

        int k = 0;
        bool is_minus = false; // 正负

        while(k < str.size() && str[k] == ' ') k++; // 空格

        if(str[k] == '+') k++;
        else if(str[k] == '-') is_minus = true, k++;
        long long int number = 0;

        for(int i = k;i < str.size() && 0 <= str[i] - '0' && str[i] - '0' <= 9;i++){
            number = number * 10 + str[i] - '0';
            // 提前判断，防止溢出
            if(number >= INT_MAX && !is_minus) return INT_MAX;
            long long int ans = number * -1;
            if(is_minus && ans <= INT_MIN) return INT_MIN;
        }

        if(is_minus) number *= -1;
        return number;
    }
};
```

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

最多扫过整个字符串，符号、累计值和下标各用常数空间。
