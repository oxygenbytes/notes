---
title: "[剑指 Offer 42] 连续子数组的最大和"
date: 2021-02-18
path: swordoffer/剑指-offer-42连续子数组的最大和
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/42
---

## 题目

[原题 · LCR 161 连续天数的最高销售额 ↗](https://leetcode.cn/problems/lian-xu-zi-shu-zu-de-zui-da-he-lcof/)

输入一个整型数组，数组中的一个或连续多个整数组成一个子数组。求所有子数组的和的最大值。

要求时间复杂度为O(n)。

> 输入　`nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`
>
> 输出　`6`
>
> 从 4 开始取，接上 −1、2、1，得到 6。之前的负和可以直接丢掉。

**范围**　1 ≤ arr.length ≤ 10⁵，-100 ≤ arr[i] ≤ 100。

## 解题思路

只关心以上一个数结尾的最大和。它为负时接上反而更小，从当前数重开，否则继续累加。每步同时更新全局最大值。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/42.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-42.cpp)

```cpp
class Solution {
public:
    // sum is the result of [1...k](1 <= k <= n,sum must end with nums[k])
    // if(sum < 0) sum = nums[i];
    // else sum = sum + nums[i];
    int maxSubArray(vector<int>& nums) {
        int ans = INT_MIN;
        int cur = 0;
        for(int i = 0;i < nums.size();i++){
            if(cur < 0) cur = 0;
            cur += nums[i];
            ans = max(ans, cur);
        }
        return ans;

    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-42.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

每个数只更新一次以它结尾的最大和与全局最大和。
