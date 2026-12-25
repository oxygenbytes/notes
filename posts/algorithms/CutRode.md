---
title: 剪绳子问题
date: 2019-04-05
path: posts/algorithms/cutrode
topic: 算法原理
tags:
  - Algorithms
  - 递归
  - 问题
draft: false
---

### 题目描述

给定长度为 n 的绳子，将它剪成至少两段，每段的长度都是正整数。怎样剪，才能让各段长度的乘积最大？

例如，长度为 8 的绳子可以剪成 2、3、3 三段，乘积为 18。

### 贪心思路

长度为 2 或 3 时，因为至少要剪一刀，答案分别是 1 和 2。从 4 开始，尽量多剪出长度为 3 的段，但要避免留下 1。最后的 4 拆成 2 和 2，乘积比 3 和 1 更大。

| n 除以 3 的余数 | 最后的处理 |
| --- | --- |
| 0 | 全部剪成 3 |
| 1 | 少剪一个 3，把最后的 4 拆成两个 2 |
| 2 | 留下一个 2 |

#### 实现代码

```java
public int cutRope2(int target) {
    if (target < 2)
        return 0;
    if (target == 2)
        return 1;
    if (target == 3)
        return 2;

    int numOf3 = target / 3;
    int numOf2 = 0;
    if (target % 3 == 1) {
        numOf3--;
        numOf2 = 2;
    }
    if(target % 3 == 2){
        numOf2 = 1;
    }
    //  int numOf2 = (target -  numOf3*3) / 2;
    return (int) (Math.pow(2, numOf2) * Math.pow(3, numOf3));
}
```

### 递推算法

#### 数学分析

当 n 分别为 2、3、4、5 时，最大乘积依次为 1、2、4、6。当 n ≥ 6 时，先剪下长度为 3 的一段，递推式为 `f(n) = 3 × f(n − 3)`。

#### 实现代码

```java
public int cutRope(int target) {
        int n = 60;
        int[] dp = new int[n+1];
        dp[2] = 1;dp[3] = 2;
        dp[4] = 4;dp[5] = 6;
        for(int i = 6;i <= 60;i++){
            dp[i] = 3 * dp[i-3];
        }
        return dp[target];
}
```

### 递归算法

#### 数学分析

当 n 分别为 2、3、4、5 时，最大乘积依次为 1、2、4、6。当 n ≥ 6 时，先剪下长度为 3 的一段，递推式为 `f(n) = 3 × f(n − 3)`。

#### 实现代码

```java
public class Solution {
public int cutRope(int target) {
            if (target == 2)
                return 1;
            if (target == 3)
                return 2;
            if(target == 4)
                return 4;
            if(target == 5)
                return 6;
            return cutRope(target - 3) * 3;
    }
}
```
