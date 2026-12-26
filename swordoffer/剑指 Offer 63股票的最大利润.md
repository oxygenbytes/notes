---
title: "[剑指 Offer 63] 股票的最大利润"
date: 2021-02-18
path: swordoffer/剑指-offer-63股票的最大利润
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/63
---

## 题目

[原题 · LCR 188 买卖芯片的最佳时机 ↗](https://leetcode.cn/problems/gu-piao-de-zui-da-li-run-lcof/)

假设把某股票的价格按照时间先后顺序存储在数组中，请问买卖该股票一次可能获得的最大利润是多少？

> 输入　`prices = [7, 1, 5, 3, 6, 4]`
>
> 输出　`5`
>
> 在价格为 1 时买入，之后价格最高为 6，所以最多赚 5。

**范围**　0 ≤ 数组长度 ≤ 10⁵。

<details>
<summary>其他示例</summary>

- `[7,6,4,3,1]` → `0`

</details>

## 解题思路

每天先记下到目前为止的最低价，算出今天卖出能赚多少，再更新最大利润。不赚钱时就不交易。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/63.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-63.cpp)

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int n = prices.size();
        if(n == 0) return 0;
        int res = 0;
        // use minv to keep the min value
        for(int i = 0, minv = prices[0];i < n;i++){
            res = max(res, prices[i] - minv);
            if(minv > prices[i]) minv = prices[i];
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-63.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

一遍扫描同时维护最低买价和最大利润。
