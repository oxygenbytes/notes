---
title: "[剑指 Offer 56-I] 数组中数字出现的次数"
date: 2021-02-18
path: swordoffer/剑指-offer-56-i数组中数字出现的次数
topic: 位运算
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/56-i
---

## 题目

[原题 · LCR 177 撞色搭配 ↗](https://leetcode.cn/problems/shu-zu-zhong-shu-zi-chu-xian-de-ci-shu-lcof/)

一个整型数组 nums 里除两个数字之外，其他数字都出现了两次。请写程序找出这两个只出现一次的数字。要求时间复杂度是O(n)，空间复杂度是O(1)。

> 输入　`nums = [1, 2, 1, 3, 2, 5]`
>
> 输出　`[3, 5]`
>
> 两个 1 和两个 2 分别抵消，剩下的 3 和 5 可以用一个不同的二进制位分开。

**范围**　2 ≤ nums.length ≤ 10000。

## 解题思路

全部异或后只剩两个单独出现的数的异或值。挑其中一个为 1 的位分组，两数一定分开，组内再异或即可。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/56-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-56-I.cpp)

```cpp
/*
    异或得到 x^y
    取 x与y中第k位为1的数
    将数分为两个集合，第k位为1的集合和第k位不是1的集合
    其中x y分别在这两个集合，且相同的元素是在同一个集合里面
    于是将其转化成了求重复数字中的单个数值的问题
 */
class Solution {
public:
    vector<int> singleNumbers(vector<int>& nums) {
        int sum = 0;
        for(auto x : nums) sum ^= x;

        int k = 0;
        while(!(sum >> k & 1)) k++;

        int first = 0;
        for(auto x : nums){
            if(x >> k & 1)
                first ^= x;
        }
        return vector<int>{first, first^sum};
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-56-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

求异或值和分组各扫一遍，固定字长下找分组位只需常数时间。
