---
title: "[剑指 Offer 49] 丑数"
date: 2021-02-18
path: swordoffer/剑指-offer-49丑数
topic: 动态规划
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/49
---

## 题目

[原题 · LCR 168 丑数 ↗](https://leetcode.cn/problems/chou-shu-lcof/)

我们把只包含质因子 2、3 和 5 的数称作丑数（Ugly Number）。求按从小到大的顺序的第 n 个丑数。

> 输入　`n = 10`
>
> 输出　`12`
>
> 按从小到大的顺序，前十个是 1、2、3、4、5、6、8、9、10、12。

**范围**　1 ≤ n ≤ 1690，按约定 1 是第一个丑数。

## 解题思路

给 2、3、5 各设一个指针，分别乘上指向的丑数，选最小的作为下一项。所有得到相同最小值的指针都要前进，避免重复。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/49.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-49.cpp)

```cpp
class Solution {
public:
    int nthUglyNumber(int n) {
        vector<int> num(1, 1);

        int i = 0, j = 0, k = 0;
        while(--n){
            int t = min(num[i] * 2, min(num[j] * 3, num[k] * 5));
            num.push_back(t);
            // cout<<i<<" "<<j<<" "<<k<<" "<<endl;
            if(num[i] * 2 == t) i ++ ;
            if(num[j] * 3 == t) j ++ ;
            if(num[k] * 5 == t) k ++ ;
        }
        return num.back();
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-49.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

每生成一项只比较三个候选值。后面的指针还要回头读取已有的 n 项。
