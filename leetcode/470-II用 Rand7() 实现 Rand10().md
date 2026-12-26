---
title: "[470] 用 Rand7() 实现 Rand10()"
date: 2021-06-11
path: leetcode/470-ii用-rand7-实现-rand10-
topic: 数学与概率
tags:
  - LeetCode
draft: false
visualization: leetcode/470-ii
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

两次独立的 rand7 可以生成 49 个等可能结果。只保留前 40 个，再均分为十组。

这里直接调用题目提供的 `rand7()`，避免用取余模拟时引入偏差。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/470-ii.json)

## 代码实现

### C++ 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/470-ii.cpp)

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

### 早期写法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/470-ii.early.cpp)

```cpp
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

其他版本　[2021-03-01 的题解](/leetcode/470用-rand7-实现-rand10/)

## 复杂度分析

**时间**　期望 `O(1)`。

**额外空间**　`O(1)`。

每轮接受的概率是 40/49，平均调用 rand7 共 2 × 49/40 次。重抽次数没有固定上界，每轮只存一个编号。
