---
title: "[剑指 Offer 66] 构建乘积数组"
date: 2021-02-18
path: swordoffer/剑指-offer-66构建乘积数组
topic: 前缀积与后缀积
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/66
---

## 题目

[原题 · LCR 191 按规则计算统计结果 ↗](https://leetcode.cn/problems/gou-jian-cheng-ji-shu-zu-lcof/)

给定一个数组 A[0,1,…,n-1]，请构建一个数组 B[0,1,…,n-1]，其中 B[i] 的值是数组 A 中除了下标 i 以外的元素的积, 即 B[i]=A[0]×A[1]×…×A[i-1]×A[i+1]×…×A[n-1]。不能使用除法。

> 输入　`nums = [1, 2, 0, 4]`
>
> 输出　`[0, 0, 8, 0]`
>
> 除去 0 所在的位置，其余三个位置的乘积都含有 0。只有第三项是 1 × 2 × 4。

**范围**　数组长度不超过 10⁵，各项结果在 32 位整数范围内。

<details>
<summary>其他示例</summary>

- `[1,2,3,4,5]` → `[120,60,40,30,24]`

</details>

## 解题思路

先从左到右存下每项左侧的乘积。再倒着扫，用一个变量累计右侧的乘积，乘回当前项，整个过程不需要除法。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/66.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-66.cpp)

```cpp
class Solution {
public:
    vector<int> constructArr(vector<int>& a) {
        if(a.size() == 0) return {};

        vector<int> ans(a.size(), 0);

        ans[0] = 1;

        for(int i = 1, mult = a[0];i < a.size();i++){
            ans[i] = mult;
            mult *= a[i];
        }

        for(int i = a.size() - 2, mult = a[a.size()-1];i >= 0;i--){
            ans[i] *= mult;
            mult *= a[i];
        }

        return ans;

    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-66.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

从左到右、从右到左各走一次，借用结果数组存前缀积，只另存右侧的积。
