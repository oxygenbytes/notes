---
title: "[剑指 Offer 14-I] 剪绳子"
date: 2021-02-18
path: swordoffer/剑指-offer-14-i剪绳子
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/14-i
---

## 题目

[原题 · LCR 131 砍竹子 I ↗](https://leetcode.cn/problems/jian-sheng-zi-lcof/)

给你一根长度为 n 的绳子，剪成至少两段，每段长度都是正整数。求这些绳段长度的乘积最大能是多少。

> 输入　`n = 10`
>
> 输出　`36`
>
> 10 分成 3、3、4，乘积是 36。最后的 4 若再拆成 3 和 1，乘积反而小了。

**范围**　2 ≤ n ≤ 58。

<details>
<summary>其他示例</summary>

- `2` → `1`

</details>

## 解题思路

短绳直接列出必须剪一刀时的最大乘积。长度超过 6 后先剪下一段 3，再递归求剩余部分，避免留下孤立的 1。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/14-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-14-I.cpp)

```cpp
class Solution {
public:
    int cuttingRope(int length) {
        if(length > 58 || length < 2)
            return 0;
        // if length > 6 result(length) = result(length - 3) * 3;
        if(length == 2) return 1;
        if(length == 3) return 2;
        if(length == 4) return 4;
        if(length == 5) return 6;
        if(length == 6) return 9;
        return cuttingRope(length-3) * 3;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-14-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

每次递归减去 3，直到剩下的长度能直接查出答案。栈深随绳长线性增长。
