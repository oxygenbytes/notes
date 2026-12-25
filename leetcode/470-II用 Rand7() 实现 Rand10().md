---
title: "[470] 用 Rand7() 实现 Rand10()"
date: 2021-06-11
path: leetcode/470-ii用-rand7-实现-rand10-
topic: 数学与概率
tags:
  - LeetCode
draft: false
---

[原题 ↗](https://leetcode.cn/problems/implement-rand10-using-rand7/)

两次独立的 rand7 可以生成 49 个等可能结果。只保留前 40 个，再均分为十组。

这里直接调用题目提供的 `rand7()`，避免用取余模拟时引入偏差。

## 题目

```text
已有方法 rand7 可生成 1 到 7 范围内的均匀随机整数，试写一个方法 rand10 生成 1 到 10 范围内的均匀随机整数。

不要使用系统的 Math.random() 方法。

示例 1:

输入: 1
输出: [7]

示例 2:

输入: 2
输出: [8,4]

示例 3:

输入: 3
输出: [8,1,10]

提示:

rand7 已定义。
传入参数: n 表示 rand10 的调用次数。

进阶:

rand7()调用次数的 期望值 是多少 ?
你能否尽量少调用 rand7() ?

Related Topics Random Rejection Sampling
```

## C++ 解法

```cpp
class Solution {
public:

    int rand10() {

        while(true) {
            int t = (rand7() - 1) * 7 + rand7();
            if (t <= 40) {
                return t % 10 + 1;
            }
        }

    }
};
```

## 早期写法

```cpp
/*
* 470 用 Rand7() 实现 Rand10()
* 2021-06-11 20:19:42
* @author oxygenbytes
*/ 
#include "leetcode.h" 

// The rand7() API is already defined for you.
// int rand7();
// @return a random integer in the range 1 to 7
int rand7();

class Solution {
public:
    int rand10() {
      while(true){
          int t = (rand7() - 1) * 7 + rand7(); // 1-49
          if(t <= 40) return t % 10 + 1;        
      }
    }
};

   
```

## 其他版本

- [2021-03-01 的题解](/leetcode/470用-rand7-实现-rand10/)
