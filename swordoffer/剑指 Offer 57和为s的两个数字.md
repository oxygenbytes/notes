---
title: "[剑指 Offer 57] 和为s的两个数字"
date: 2021-02-18
path: swordoffer/剑指-offer-57和为s的两个数字
topic: 双指针与滑动窗口
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/57
---

## 题目

[原题 · LCR 179 查找总价格为目标值的两个商品 ↗](https://leetcode.cn/problems/he-wei-sde-liang-ge-shu-zi-lcof/)

输入一个递增排序的数组和一个数字 s，在数组中查找两个数，使得它们的和正好是 s。如果有多对数字的和等于 s，则输出任意一对即可。

> 输入　`nums = [2, 7, 11, 15]，target = 17`
>
> 输出　`[2, 15]`
>
> 固定第一个数 2，在右侧找 17 − 2，正好有 15。这里返回两个数的值。

**范围**　1 ≤ nums.length ≤ 10⁵，1 ≤ nums[i] ≤ 10⁶。

## 解题思路

依次固定一个数，只在它右边的有序区间里二分找补数。这样能检查到最后一项，也不会重复使用同一个位置。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/57.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/57.cpp)

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

        for(int i = 0;i < nums.size();i++){
            if(nums[i] > target) continue;
            if(binary_search(nums.begin() + i + 1, nums.end(), target - nums[i])) return {nums[i], target - nums[i]};
        }
        return {};
    }

};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-57.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-57.cpp)

## 复杂度分析

**时间**　`O(n log n)`。

**额外空间**　`O(1)`。

依次固定 n 个候选，在剩余有序区间二分查找差值。二分不需额外数组。
