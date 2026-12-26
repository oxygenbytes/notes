---
title: "[剑指 Offer 11] 旋转数组的最小数字"
date: 2021-02-18
path: swordoffer/剑指-offer-11旋转数组的最小数字
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/11
---

## 题目

[原题 · LCR 128 库存管理 I ↗](https://leetcode.cn/problems/xuan-zhuan-shu-zu-de-zui-xiao-shu-zi-lcof/)

把一个数组最开始的若干个元素搬到数组的末尾，我们称之为数组的旋转。输入一个递增排序的数组的一个旋转，输出旋转数组的最小元素。例如，数组 [3,4,5,1,2] 为 [1,2,3,4,5] 的一个旋转，该数组的最小值为1。

> 输入　`nums = [2, 2, 2, 0, 1]`
>
> 输出　`0`
>
> 开头有三个 2，旋转后最小的 0 在下标 3。

**范围**　数组非空，元素按非递减顺序排列后旋转，允许相等。

<details>
<summary>其他示例</summary>

- `[3,4,5,1,2]` → `1`

</details>

## 解题思路

先删去末尾与首项相等的候选，消除两段边界的歧义。若剩余末项不小于首项，直接返回首项，否则二分第一个小于首项的位置。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/11.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-11.cpp)

```cpp
class Solution {
public:
    int minArray(vector<int>& numbers) {
        int k = numbers.size() - 1;

        while(k > 0 && numbers[k] == numbers[0]) k--; // 去尾
        if(numbers[k] >= numbers[0]) return numbers[0];

        int left = 0, right = k;

        while(left < right){ // 二分
            int mid = (left + right) >> 1;
            if(numbers[mid] < numbers[0]) right = mid;
            else left = mid + 1;
        }
        return numbers[right];
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-11.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

端点重复时需要逐个排除，全相等时退化为线性扫描。只保留区间端点和中点。
