---
title: "[剑指 Offer 57-II] 和为s的连续正数序列"
date: 2021-02-18
path: swordoffer/剑指-offer-57-ii和为s的连续正数序列
topic: 双指针与滑动窗口
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/57-ii
---

## 题目

[原题 · LCR 180 文件组合 ↗](https://leetcode.cn/problems/he-wei-sde-lian-xu-zheng-shu-xu-lie-lcof/)

输入一个正整数 target，输出所有和为 target 的连续正整数序列（至少含有两个数）。

序列内的数字由小到大排列，不同序列按照首个数字从小到大排列。

> 输入　`target = 15`
>
> 输出　`[[1, 2, 3, 4, 5], [4, 5, 6], [7, 8]]`
>
> 1 到 5、4 到 6、7 到 8，三段连续正整数的和都是 15。

**范围**　1 ≤ target ≤ 10⁵。

<details>
<summary>其他示例</summary>

- `target = 9` → `[[2,3,4],[4,5]]`

</details>

## 解题思路

用首尾两数和项数算区间和。和偏小就增大右端，偏大就移走左端，命中后同时移动两端，继续寻找下一组。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/57-ii.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-57-II.cpp)

```cpp
class Solution {
public:
    vector<vector<int>> findContinuousSequence(int target) {
        vector<vector<int>> res;

        vector<int> temp;

        for(int i = 1, j = 2;i < j && j < target;) {
            int ans = (i + j) * (j - i + 1) / 2;

            if (ans == target) {
                temp.clear();
                for (int k = i; k <= j; k++)
                    temp.push_back(k);
                res.push_back(temp);
                i++;j++;
            } else if (ans < target) {
                j++;
            } else
                i++;
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-57-II.cpp)

## 复杂度分析

**时间**　`O(T+L)`。

**额外空间**　`O(M)`。

两端只向前移动，最多走到目标值 T。还要写出 L 个结果元素，临时数组最长为 M，即最长一段的长度。
