---
title: "[剑指 Offer 53-II] 0～n-1中缺失的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-53-ii0n-1中缺失的数字
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
一个长度为n-1的递增排序数组中的所有数字都是唯一的，并且每个数字都在范围0～n-1之内。在范围0～n-1内的n个数字中有且只有一个数字不在该数组中，请找出
这个数字。

示例 1:

输入: [0,1,3]
输出: 2

示例 2:

输入: [0,1,2,3,4,5,6,7,9]
输出: 8

限制：

1 <= 数组长度 <= 10000
Related Topics 数组 二分查找
```

## 参考实现

```cpp
/*
* 剑指 Offer 53 - II 0～n-1中缺失的数字
* 2021-02-18 11:44:18
* @author oxygenbytes
*/ 
#include "leetcode.h" 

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

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-53-II.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-53-II.cpp)
