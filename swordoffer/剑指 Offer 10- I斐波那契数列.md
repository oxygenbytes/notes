---
title: "[剑指 Offer 10-I] 斐波那契数列"
date: 2021-02-18
path: swordoffer/剑指-offer-10-i斐波那契数列
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/10-i
---

## 题目

[原题 · LCR 126 斐波那契数 ↗](https://leetcode.cn/problems/fei-bo-na-qi-shu-lie-lcof/)

写一个函数，输入 n，求斐波那契数列的第 n 项。第 0 项为 0，第 1 项为 1，之后每一项为前两项之和。结果对 1000000007 取余。

> 输入　`n = 7`
>
> 输出　`13`
>
> 从第 0 项起依次是 0、1、1、2、3、5、8、13，第 7 项为 13。

**范围**　0 ≤ n ≤ 100。

<details>
<summary>其他示例</summary>

- `n = 2` → `1`
- `n = 5` → `5`

</details>

## 解题思路

从 0 和 1 出发，每次只保留相邻两项，把它们的和作为下一项。每次加法后都对 1000000007 取余。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/10-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/10-i.cpp)

```cpp
class Solution {
public:
    int fib(int n) {
        if( n == 0) return 0;
        if( n == 1) return 1;
        if( n == 2) return 1;

        int a = 1, b = 1;
        int temp;
        for(int i = 3;i <= n;i++){
            temp = b % (1000000007);
            b = (a + b) % (1000000007);
            a = temp;
        }
        return b;
    }
};
```

### JavaScript 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-10-I.js)

```js
var fib = function(n) {
    if (n == 0) return 0;
    if (n == 1 || n == 2) return 1;

    const mod = 1e9 + 7;
    let a = 1, b = 1;

    for (let i = 3;i <= n;i++) {
        let sum = (a + b) % mod;
        a = b, b = sum;
    }
    return b;

};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-10-I.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-10-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

每前进一步只做一次加法和取模，始终保留相邻两项。
