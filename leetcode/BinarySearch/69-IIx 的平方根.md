---
title: "[69] x 的平方根"
date: 2021-06-12
path: leetcode/binarysearch/69-iix-的平方根-
topic: 二分查找
tags:
  - LeetCode
draft: false
---

## 题目

```text
实现 int sqrt(int x) 函数。

计算并返回 x 的平方根，其中 x 是非负整数。

由于返回类型是整数，结果只保留整数的部分，小数部分将被舍去。

示例 1:

输入: 4
输出: 2

示例 2:

输入: 8
输出: 2
说明: 8 的平方根是 2.82842...,
     由于返回类型是整数，小数部分将被舍去。

Related Topics 数学 二分查找
```

## 参考实现

```cpp
/*
* 69 x 的平方根
* 2021-06-12 19:07:35
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    int mySqrt(int x) {
        int left = 0, right = x;
        while(left < right){
            int mid = left + right + 1>> 1;
            if(mid <= x / mid) left = mid;
            else right =  mid - 1;
        }
        return left;
    }
};

   
```

## 其他版本

- [2021-02-26 的题解](/leetcode/69x-的平方根/)

原始代码　[C++](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/lc-69.cpp)
