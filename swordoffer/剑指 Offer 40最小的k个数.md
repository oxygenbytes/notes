---
title: "[剑指 Offer 40] 最小的k个数"
date: 2021-02-18
path: swordoffer/剑指-offer-40最小的k个数
topic: 堆与优先队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/40
---

## 题目

[原题 · LCR 159 库存管理 III ↗](https://leetcode.cn/problems/zui-xiao-de-kge-shu-lcof/)

输入整数数组 arr，找出其中最小的 k 个数。例如，输入4、5、1、6、2、7、3、8这8个数字，则最小的4个数字是1、2、3、4。

> 输入　`nums = [3, 2, 1, 5, 6, 4]，k = 3`
>
> 输出　`[1, 2, 3]（顺序不限）`
>
> 堆里有 3、2、1 后，再遇到的 5、6、4 都比堆顶大，三个候选不变。C++ 从大根堆中弹出的顺序是 3、2、1，也符合题意。

**范围**　0 ≤ k ≤ 数组长度 ≤ 10000，元素的取值为 0 到 10000。

<details>
<summary>其他示例</summary>

- `arr = [0,1,2,1], k = 1` → `[0]`

</details>

## 解题思路

只保留 k 个候选，用大根堆把候选中最大的放在堆顶。新数更小时替换堆顶，否则直接跳过。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/40.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-40.cpp)

```cpp
class Solution {
public:
    vector<int> getLeastNumbers(vector<int>& arr, int k) {
        int n = arr.size();
        priority_queue<int, vector<int>, less<int>> pq;

        for(int i = 0;i < n;i++){
            if(pq.size() < k){
                pq.push(arr[i]);
            }else{
                if(pq.size() && pq.top() > arr[i]) pq.pop(), pq.push(arr[i]);
            }
        }
        vector<int> ans;
        while(pq.size()) ans.push_back(pq.top()), pq.pop();

        return ans;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-40.cpp)

## 复杂度分析

**时间**　`O(n log (k+1))`。

**额外空间**　`O(k)`。

扫描 n 个数，插入或弹出至多调整 log k 层。堆里最多保留 k 个数，k 为 0 时可直接返回空数组。
