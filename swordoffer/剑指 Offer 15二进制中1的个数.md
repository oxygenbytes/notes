---
title: "[剑指 Offer 15] 二进制中1的个数"
date: 2021-02-18
path: swordoffer/剑指-offer-15二进制中1的个数
topic: 位运算
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/15
---

## 题目

[原题 · LCR 133 位 1 的个数 ↗](https://leetcode.cn/problems/er-jin-zhi-zhong-1de-ge-shu-lcof/)

请实现一个函数，输入一个整数（以二进制串形式），输出该数二进制表示中 1 的个数。例如，把 9 表示成二进制是 1001，有 2 位是 1。因此，如果输入9，则该函数输出 2。

> 输入　`n = 11`
>
> 输出　`3`
>
> 11 的二进制为 1011，最低位往上依次读到 1、1、0、1。

**范围**　按 32 位无符号整数处理。示例用十进制输入，前导零不影响计数。

<details>
<summary>其他示例</summary>

- `00000000000000000000000000001011` → `3`
- `00000000000000000000000010000000` → `1`
- `11111111111111111111111111111101` → `31`

</details>

## 解题思路

用最低位和 1 做按位与，把结果累加后右移一位。固定检查 32 次，移走的每个 1 都只统计一次。

例如 11 的二进制是 `1011`，右移过程中依次读出 1、1、0、1，其余 28 位都是 0。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/15.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-15.cpp)

```cpp
class Solution {
public:
    int hammingWeight(uint32_t n) {
        int ans = 0;
        for(int i = 31;i >= 0;i--){
            ans += (n & 1);
            n >>= 1;
        }
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-15.cpp)

## 复杂度分析

**时间**　`O(1)`。

**额外空间**　`O(1)`。

整数固定为 32 位，逐位检查，只维护一个计数器。
