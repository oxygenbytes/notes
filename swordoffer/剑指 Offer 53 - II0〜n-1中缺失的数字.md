---
title: "[剑指 Offer 53-II] 0～n-1中缺失的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-53-ii0n-1中缺失的数字
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/53-ii
---

## 题目

[原题 · LCR 173 点名 ↗](https://leetcode.cn/problems/que-shi-de-shu-zi-lcof/)

长度为 n − 1 的严格递增数组中，所有数字都在 0 到 n − 1 之间。这个范围里有且只有一个数字没出现，请找出它。

> 输入　`nums = [0, 1, 3, 4, 5]`
>
> 输出　`2`
>
> 从下标 2 起，数值第一次比下标多 1，缺的正好是 2。

**范围**　1 ≤ 数组长度 ≤ 10000。

<details>
<summary>其他示例</summary>

- `[0,1,3]` → `2`
- `[0,1,2,3,4,5,6,7,9]` → `8`

</details>

## 解题思路

缺失值之前，数值和下标相等。缺失值之后，数值大于下标。二分找到第一次不相等的位置，若始终相等就缺最后一个数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/53-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-53-II.cpp)

```cpp
class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int left = 0, right = nums.size()  -1;
        if(nums.size() == 0) return 0;
        while(left < right){
            int mid = left + right >> 1;
            if(nums[mid] != mid) right = mid;
            else left = mid + 1;
        }
        if(nums[left] == left) return nums.size();
        return left;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-53-II.cpp)

## 复杂度分析

**时间**　`O(log n)`。

**额外空间**　`O(1)`。

每次比较都能判断缺口在哪半边，二分只要常数个下标。
