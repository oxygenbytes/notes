---
title: "[剑指 Offer 59-I] 滑动窗口的最大值"
date: 2021-02-18
path: swordoffer/剑指-offer-59-i滑动窗口的最大值
topic: 双指针与滑动窗口
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/59-i
---

## 题目

[原题 · LCR 183 望远镜中最高的海拔 ↗](https://leetcode.cn/problems/hua-dong-chuang-kou-de-zui-da-zhi-lcof/)

给定一个数组 nums 和滑动窗口的大小 k，请找出所有滑动窗口里的最大值。

> 输入　`nums = [1, 3, -1, -3, 5, 3, 6, 7]，k = 3`
>
> 输出　`[3, 3, 5, 5, 6, 7]`
>
> 窗口从下标 0 移到 1，3 还在窗口里。滑到下标 2 时，新进来的 5 成了最大值。

**范围**　数组非空时，1 ≤ k ≤ nums.length。

## 解题思路

队列里存下标，队头过期就移走。加入新数前，从队尾删掉比它小的候选。窗口形成后，队头对应的值就是最大值。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/59-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-59-I.cpp)

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        vector<int> res;
        deque<int> q; // which keep index

        for(int i = 0;i < nums.size();i++){
            while(q.size() && q.front() <= i - k) q.pop_front();// when out of windows
            while(q.size() && nums[q.back()] <= nums[i]) q.pop_back(); // when new element is big
            q.push_back(i); // push current index
            if(i >= k - 1) res.push_back(nums[q.front()]);
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-59-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(k)`。

每个下标只进出队列各一次，队列里至多保留窗口内的 k 个下标。
