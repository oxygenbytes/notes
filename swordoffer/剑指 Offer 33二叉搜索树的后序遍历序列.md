---
title: "[剑指 Offer 33] 二叉搜索树的后序遍历序列"
date: 2021-02-18
path: swordoffer/剑指-offer-33二叉搜索树的后序遍历序列
topic: 树与二叉树
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/33
---

## 题目

[原题 · LCR 152 验证二叉搜索树的后序遍历序列 ↗](https://leetcode.cn/problems/er-cha-sou-suo-shu-de-hou-xu-bian-li-xu-lie-lcof/)

输入一个整数数组，判断它是否可能是某棵二叉搜索树的后序遍历序列。假设数组中任意两个数字互不相同。

> 输入　`postorder = [1, 3, 2, 6, 5]`
>
> 输出　`true`
>
> 末尾的 5 是根。前面的 1、3、2 都小于 5，右边的 6 大于 5。再看左边，2 也能把 1 和 3 分开。

**范围**　数组长度 ≤ 1000。

## 解题思路

末项是根。前面先是一段小于根的数，接下来必须全都大于根。检查分界后对这两段递归做同样的判断。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/33.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-33.cpp)

```cpp
class Solution {
public:
    bool verifyPostorder(vector<int>& postorder) {
        int n = postorder.size();
        return verify(postorder, 0, n - 1);
    }
    bool verify(vector<int>& postorder, int left, int right){
        if(left > right) return true;

        int i;
        for(i = left;i < right;i++){
            if(postorder[i] > postorder[right]) break;
        }
        int pivot = i;

        for(;i < right;i++){
            if(postorder[i] < postorder[right]){
                return false;
            }
        }
        return verify(postorder, left, pivot - 1) && verify(postorder, pivot, right - 1);
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-33.cpp)

## 复杂度分析

**时间**　`O(n²)`。

**额外空间**　`O(n)`。

每层都要找分界并检查剩余区间。单调序列每次只少一个元素，栈深可达 n。
