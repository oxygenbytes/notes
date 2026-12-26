---
title: "[剑指 Offer 43] 1～n 整数中 1 出现的次数"
date: 2021-02-18
path: swordoffer/剑指-offer-431n-整数中-1-出现的次数
topic: 数学与概率
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/43
---

## 题目

[原题 · LCR 162 数字 1 的个数 ↗](https://leetcode.cn/problems/1nzheng-shu-zhong-1chu-xian-de-ci-shu-lcof/)

输入一个整数 n，求1～n这n个整数的十进制表示中1出现的次数。

> 输入　`n = 13`
>
> 输出　`6`
>
> 1、10、11、12、13 中有数字 1，其中 11 贡献两次。

**范围**　1 ≤ n < 2³¹。

<details>
<summary>其他示例</summary>

- `n = 12` → `5`

</details>

## 解题思路

固定一个十进制位，把数字拆成高位、当前位和低位。高位决定完整轮数，当前位为 1 时还要加上低位值加一，大于 1 时再加一整段。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/43.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-43.cpp)

```cpp
class Solution {
public:
    int countDigitOne(int n) {
        vector<int> number;
        while(n) number.push_back(n % 10), n /= 10;
        //ab*c*def left=>ab right=>def t = power(10,c)
        // 0-(ab-1) c=1 t  ans += ab * t
        // ab 1. c = 0 ab * t ans += 0
        //    2. c = 1 def ans += def
        //    3. c = 2 t ans += t
        int ans = 0;
        for(int i = number.size() - 1;i >= 0;i--){
            int left = 0, right = 0, t =1;
            for(int j = number.size() - 1;j > i;j--) left = left * 10 + number[j];
            for(int j = i - 1;j >= 0;j--) right = right * 10 + number[j], t *= 10;
            ans += t * left;
            if(number[i] == 1) ans += right + 1;
            if(number[i] > 1) ans += t;
        }
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-43.cpp)

## 复杂度分析

**时间**　`O(d²)`。

**额外空间**　`O(d)`。

d 是 n 的十进制位数。代码逐位枚举，每次重新拼出高位和低位。数组需要存 d 位数字。
