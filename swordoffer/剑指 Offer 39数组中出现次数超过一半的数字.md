---
title: "[剑指 Offer 39] 数组中出现次数超过一半的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-39数组中出现次数超过一半的数字
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/39
---

## 题目

[原题 · LCR 158 库存管理 II ↗](https://leetcode.cn/problems/shu-zu-zhong-chu-xian-ci-shu-chao-guo-yi-ban-de-shu-zi-lcof/)

数组中有一个数字出现的次数超过数组长度的一半，请找出这个数字。

你可以假设数组是非空的，并且给定的数组总是存在多数元素。

> 输入　`nums = [2, 2, 1, 1, 1, 2, 2]`
>
> 输出　`2`
>
> 四个 2 和三个 1 逐个配对，最后剩下一个 2。

**范围**　1 ≤ 数组长度 ≤ 50000。

<details>
<summary>其他示例</summary>

- `[1, 2, 3, 2, 2, 2, 5, 4, 2]` → `2`

</details>

## 解题思路

把两个不同的数配成一对抵消。多数元素比其他元素加起来还多，全部抵消后仍会留下它。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/39.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/39.cpp)

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int res = nums[0];
        int freq = 1;

        for(int i = 1;i < nums.size();i++){
            if(nums[i] == res){
                freq++;
            }else{
                if(freq == 0){
                    res = nums[i];
                    freq = 1;
                }else{
                    freq--;
                }
            }
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-39.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-39.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

扫描一遍，每步更新候选和次数。
