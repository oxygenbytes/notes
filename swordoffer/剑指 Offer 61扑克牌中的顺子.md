---
title: "[剑指 Offer 61] 扑克牌中的顺子"
date: 2021-02-18
path: swordoffer/剑指-offer-61扑克牌中的顺子
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/61
---

## 题目

[原题 · LCR 186 文物朝代判断 ↗](https://leetcode.cn/problems/bu-ke-pai-zhong-de-shun-zi-lcof/)

从扑克牌中随机抽5张牌，判断是不是一个顺子，即这5张牌是不是连续的。2～10为数字本身，A为1，J为11，Q为12，K为13，而大、小王为 0，可以看成任意数字。A 不能视为 14。

> 输入　`cards = [0, 0, 1, 2, 5]`
>
> 输出　`true`
>
> 两张大小王分别当作 3 和 4，刚好补齐 1 到 5。

**范围**　手牌共 5 张，每张牌的取值在 0 到 13 之间。

<details>
<summary>其他示例</summary>

- `[1,2,3,4,5]` → `true`

</details>

## 解题思路

排序后先跳过大小王。普通牌有重复就不能成顺子，否则只要最大和最小普通牌的差小于 5，空位就能由大小王补齐。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/61.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-61.cpp)

```cpp
class Solution {
public:
    bool isStraight(vector<int>& nums) {
        if(nums.size() != 5) return false;

        sort(nums.begin(), nums.end());

        int k = 0;
        while(!nums[k]) k++;
        for(int i = k + 1; i < 5;i++){
            if(nums[i] == nums[i-1]) return false;
        }
        return nums[4] - nums[k] <= 4;
    }
};
```

## 复杂度分析

**时间**　`O(1)`。

**额外空间**　`O(1)`。

手牌固定为 5 张，排序、查重和计算缺口的工作量都有固定上限。
