---
title: "[470] 用 Rand7() 实现 Rand10()"
date: 2021-03-01
path: leetcode/470用-rand7-实现-rand10
editionOf: leetcode/470-ii用-rand7-实现-rand10-
topic: 数学与概率
tags:
  - LeetCode
draft: false
visualization: leetcode/470
---

## 题目

[原题 ↗](https://leetcode.cn/problems/implement-rand10-using-rand7/)

已有 rand7() 可以等概率产生 1 到 7 的整数。只用它实现 rand10()，让 1 到 10 出现的概率相同。示例中的 rolls 是为复现一次抽样而给出的 rand7() 返回序列。

> 输入　`rolls = [6, 6, 2, 4]`
>
> 输出　`2`
>
> 两次 6 得到 41，丢掉重来。接下来的 2 和 4 得到 11，按代码取余再加一，结果为 2。

**范围**　rand7 已定义。传入参数: n 表示 rand10 的调用次数。

## 解题思路

两次独立抽样映射到 1 到 49。只取前 40 种等概率结果，按模 10 分组再加 1，剩下九种重新抽。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/470.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/470.cpp)

```cpp
// The rand7() API is already defined for you.
// int rand7();
// @return a random integer in the range 1 to 7

int rand7();

class Solution {
public:
    int rand10() {
        while(true){
            int num = (rand7() - 1) * 7 + rand7();
            if(num <= 40) return num % 10 + 1;
        }
    }
};
```

其他版本　[查看新版解法](/leetcode/470-ii用-rand7-实现-rand10-/)

## 复杂度分析

**时间**　期望 `O(1)`。

**额外空间**　`O(1)`。

每轮接受的概率是 40/49，平均调用 rand7 共 2 × 49/40 次。重抽次数没有固定上界，每轮只存一个编号。
