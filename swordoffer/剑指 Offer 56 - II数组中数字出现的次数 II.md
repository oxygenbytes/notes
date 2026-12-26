---
title: "[剑指 Offer 56-II] 数组中数字出现的次数 II"
date: 2021-02-18
path: swordoffer/剑指-offer-56-ii数组中数字出现的次数-ii
topic: 位运算
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/56-ii
---

## 题目

[原题 · LCR 178 训练计划 VI ↗](https://leetcode.cn/problems/shu-zu-zhong-shu-zi-chu-xian-de-ci-shu-ii-lcof/)

在一个数组 nums 中除一个数字只出现一次之外，其他数字都出现了三次。请找出那个只出现一次的数字。

> 输入　`nums = [2, 2, 3, 2]`
>
> 输出　`3`
>
> 三个 2 的每一位贡献都是 3 的倍数。按位取余后，剩下 3 的二进制表示。

**范围**　1 ≤ nums.length ≤ 10000，1 ≤ nums[i] < 2³¹。

<details>
<summary>其他示例</summary>

- `nums = [3,4,3,3]` → `4`
- `nums = [9,1,7,9,7,9,7]` → `1`

</details>

## 解题思路

逐位统计所有数中 1 的个数。出现三次的数在每一位都贡献 3 的倍数，取余后把各位拼回去。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/56-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-56-II.cpp)

```cpp
class Solution {
public:
    // 看每一位1的数量
    int singleNumber(vector<int>& nums) {

        int ans = 0;
        for(int i = 31;i >= 0;i--){
            int cnt = 0;
            for(auto x : nums){
                if(x >> i & 1)
                    cnt++;
            }
            if(cnt % 3 == 1){
                ans = ans * 2 + 1;
            }else{
                ans = ans * 2;
            }
        }
        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-56-II.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

每一位都扫一遍数组，整数位数固定为 32，只需位计数和结果。
