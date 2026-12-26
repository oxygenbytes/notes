---
title: "[剑指 Offer 45] 把数组排成最小的数"
date: 2021-02-18
path: swordoffer/剑指-offer-45把数组排成最小的数
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/45
---

## 题目

[原题 · LCR 164 破解闯关密码 ↗](https://leetcode.cn/problems/ba-shu-zu-pai-cheng-zui-xiao-de-shu-lcof/)

输入一个非负整数数组，把数组里所有数字拼接起来排成一个数，打印能拼接出的所有数字中最小的一个。

> 输入　`nums = [3, 30, 34, 5, 9]`
>
> 输出　`"3033459"`
>
> 30 拼在 3 前面是 303，反过来是 330，所以先放 30。

**范围**　1 ≤ nums.length ≤ 100，结果以字符串返回，保留拼接后的前导零。

<details>
<summary>其他示例</summary>

- `[10,2]` → `"102"`

</details>

## 解题思路

比较两个字符串时，把两种拼法都写出来。谁放在前面能让拼接结果更小，谁就排在前面。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/45.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-45.cpp)

```cpp
class Solution {
public:
    string minNumber(vector<int>& nums) {
        sort(nums.begin(), nums.end(), cmp);
        string res;
        for(auto x : nums) res += to_string(x);
        return res;
    }
    static bool cmp(int a, int b){
        auto as = to_string(a), bs = to_string(b);
        return as + bs < bs + as;
    }
};
```

## 复杂度分析

**时间**　`O(nL log n)`。

**额外空间**　`O(nL)`。

n 个数字最多各有 L 位，每次比较需要拼接两段，另存 n 个数字的字符串形式。
