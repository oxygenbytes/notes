---
title: "[剑指 Offer 21] 调整数组顺序使奇数位于偶数前面"
date: 2021-02-18
path: swordoffer/剑指-offer-21调整数组顺序使奇数位于偶数前面
topic: 双指针与滑动窗口
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/21
---

## 题目

[原题 · LCR 139 训练计划 I ↗](https://leetcode.cn/problems/diao-zheng-shu-zu-shun-xu-shi-qi-shu-wei-yu-ou-shu-qian-mian-lcof/)

输入一个整数数组，实现一个函数来调整该数组中数字的顺序，使得所有奇数位于数组的前半部分，所有偶数位于数组的后半部分。

> 输入　`nums = [2, 4, 1, 3, 6]`
>
> 输出　`[3, 1, 4, 2, 6]`
>
> 把左边的 2 和右边的 3 交换，再交换 4 和 1，奇数就都在前面了。

**范围**　1 ≤ nums.length ≤ 50000，元素为正整数，不要求保持原来的相对顺序。

<details>
<summary>其他示例</summary>

- `nums = [1,2,3,4]` → `[1,3,2,4]`

</details>

## 解题思路

从左找第一个偶数，从右找第一个奇数。两指针没有相遇就交换这两个数，再继续往内找。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/21.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-21.cpp)

```cpp
class Solution {
public:
    vector<int> exchange(vector<int>& nums) {
        int n = nums.size();

        int i = 0, j = nums.size() - 1;
        while(i < j){
            while(i < nums.size() && nums[i] % 2 == 1) i++;
            while(j >= 0 && nums[j] % 2 == 0) j--;
            if(i < j) swap(nums[i], nums[j]);
        }
        return nums;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-21.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

两个下标只向中间移动，交换都在原数组里做。
