---
title: "[剑指 Offer 38] 字符串的排列"
date: 2021-02-18
path: swordoffer/剑指-offer-38字符串的排列
topic: 搜索与回溯
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/38
---

## 题目

[原题 · LCR 157 套餐内商品的排列顺序 ↗](https://leetcode.cn/problems/zi-fu-chuan-de-pai-lie-lcof/)

输入一个字符串，打印出该字符串中字符的所有排列。

你可以以任意顺序返回这个字符串数组，但里面不能有重复元素。

> 输入　`s = "aba"`
>
> 输出　`["aba", "aab", "baa"]（顺序不限）`
>
> 两个 a 交换位置，得到的字符串还是一样。只看 b 在哪一位，就有三种结果。

**范围**　1 ≤ s 的长度 ≤ 8。

<details>
<summary>其他示例</summary>

- `s = "abc"` → `["abc","acb","bac","bca","cab","cba"]`

</details>

## 解题思路

用数组标记哪些下标已选，逐位试剩下的字符。拼满后把字符串放进集合去重，回退时恢复当前路径和标记。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/38.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-38.cpp)

```cpp
class Solution {
public:

    set<string> se;
    vector<string> permutation(string s) {
        vector<bool> vis(s.size(), false);
        string cur;
        dfs(s, vis, cur);
        vector<string> res;
        for(auto it = se.begin();it != se.end();it++) res.push_back(*it);
        return res;
    }
    void dfs(string& str, vector<bool>& vis, string& cur){
        if(cur.size() == str.size()){
            se.insert(cur);
            return ;
        }
        for(int i = 0;i < str.size();i++){
            if(!vis[i]){
                string temp = cur;
                cur += str[i];
                vis[i] = true;
                dfs(str, vis, cur);
                vis[i] = false;
                cur = temp;
            }
        }
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-38.cpp)

## 复杂度分析

**时间**　`O(n·n!·log(K+1))`。

**额外空间**　`O(nK+n)`。

按下标试 n! 种排列，插入有序集合时比较长度为 n 的串。K 是去重后的数量，集合存下这 K 个串，另有路径和递归栈。
