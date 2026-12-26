---
title: "[剑指 Offer 53-I] 在排序数组中查找数字 I"
date: 2021-02-18
path: swordoffer/剑指-offer-53-i在排序数组中查找数字-i
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/53-i
---

## 题目

[原题 · LCR 172 统计目标成绩的出现次数 ↗](https://leetcode.cn/problems/zai-pai-xu-shu-zu-zhong-cha-zhao-shu-zi-lcof/)

统计一个数字在非递减排序数组中出现的次数。没有找到时返回 0。

> 输入　`nums = [1, 2, 2, 2, 3, 4]，target = 2`
>
> 输出　`3`
>
> 三个 2 占了下标 1、2、3，左右端点都要算进去，所以是 3 − 1 + 1。

**范围**　0 ≤ 数组长度 ≤ 50000。

<details>
<summary>其他示例</summary>

- `nums = [5,7,7,8,8,10], target = 8` → `2`
- `nums = [5,7,7,8,8,10], target = 6` → `0`

</details>

## 解题思路

用两次二分分别找出目标值的最左和最右位置。命中后用右端减左端再加一，没命中则返回 0。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/53-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-53-I.cpp)

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        if(nums.size() == 0) return 0;

        int left = 0, right = nums.size() - 1;

        while(left < right){
            int mid = left + right >> 1;
            if(target <= nums[mid]) right = mid;
            else left = mid + 1;
        }
        int temp = left;

        left = 0, right = nums.size() - 1;
        while(left < right){
            int mid = 1 + left + right >> 1;
            if(target >= nums[mid]) left = mid;
            else right = mid - 1;
        }

        if(nums[temp] != target) return 0;
        return right - temp + 1;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-53-I.cpp)

## 复杂度分析

**时间**　`O(log n)`。

**额外空间**　`O(1)`。

用两次二分定位首尾，重复次数不会影响查找轮数。只用边界和中点。
