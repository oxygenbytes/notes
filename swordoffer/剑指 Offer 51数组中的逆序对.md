---
title: "[剑指 Offer 51] 数组中的逆序对"
date: 2021-02-18
path: swordoffer/剑指-offer-51数组中的逆序对
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/51
---

## 题目

[原题 · LCR 170 交易逆序对的总数 ↗](https://leetcode.cn/problems/shu-zu-zhong-de-ni-xu-dui-lcof/)

在数组中的两个数字，如果前面一个数字大于后面的数字，则这两个数字组成一个逆序对。输入一个数组，求出这个数组中的逆序对的总数。

> 输入　`nums = [7, 5, 6, 4]`
>
> 输出　`5`
>
> 7 比后面三个数都大，5 和 6 又各自比 4 大，共有 5 对。

**范围**　0 ≤ 数组长度 ≤ 50000。

## 解题思路

合并两个有序区间时，若右边当前数比左边当前数小，它也比左边剩余的每个数小。这些逆序对可以一次计入。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/51.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-51.cpp)

```cpp
class Solution {
public:
    int reversePairs(vector<int>& nums) {

        int result = merge(nums, 0, nums.size() - 1);
        // for(auto x :  nums) cout<<x<<" ";
        return result;
    }
    int merge(vector<int>& nums ,int left, int right){
        if(left >= right) return 0;

        vector<int> temp;
        int mid = left + right >> 1;
        int i = left, j = mid + 1;
        int res = merge(nums ,left, mid) + merge(nums, mid + 1, right);
        while(i <= mid && j <= right){
            if(nums[i] <= nums[j]) temp.push_back(nums[i++]);
            else {
                temp.push_back(nums[j++]);
                res += mid - i + 1;
            }
        }
        while(i <= mid) temp.push_back(nums[i++]);
        while(j <= right) temp.push_back(nums[j++]);
        i = left;
        for(auto x : temp){
            nums[i++] = x;
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-51.cpp)

## 复杂度分析

**时间**　`O(n log n)`。

**额外空间**　`O(n)`。

每层合并时顺便统计跨区间的逆序对，合计扫描 n 项，共约 log n 层，暂存合并结果需要线性空间。
