---
title: "[剑指 Offer 31] 栈的压入、弹出序列"
date: 2021-02-18
path: swordoffer/剑指-offer-31栈的压入弹出序列
topic: 栈与队列
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/31
---

## 题目

[原题 · LCR 148 验证图书取出顺序 ↗](https://leetcode.cn/problems/zhan-de-ya-ru-dan-chu-xu-lie-lcof/)

输入两个整数序列，第一个序列表示栈的压入顺序。判断第二个序列是否可能是它的弹出顺序，压入和弹出可以交替进行。

> 输入　`pushed = [1, 2, 3, 4, 5]，popped = [4, 5, 3, 2, 1]`
>
> 输出　`true`
>
> 压入 1 到 4 后先弹 4，再压入并弹出 5，余下的 3、2、1 依次出栈。

**范围**　0 ≤ pushed.length == popped.length ≤ 1000，0 ≤ pushed[i], popped[i] < 1000，pushed 是 popped 的排列。

<details>
<summary>其他示例</summary>

- `pushed = [1,2,3,4,5], popped = [4,3,5,1,2]` → `false`

</details>

## 解题思路

按给定顺序压入。每压一个值，只要栈顶和下一个待弹值相同，就一直弹。最后检查能否完成整个弹出序列。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/31.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/31.cpp)

```cpp
class Solution {
public:
    bool validateStackSequences(vector<int>& pushed, vector<int>& popped) {
        int n = pushed.size();
        if(n != popped.size()) return false;

        stack<int> stk;
        int j = 0;
        for(int i = 0;i < pushed.size();i++){ // push and pop
            stk.push(pushed[i]);
            while(!stk.empty() && stk.top() == popped[j]) stk.pop(),j++;
        }
        while(stk.size()){ // continue pop
            if(stk.top() == popped[j]){
                stk.pop();
                j++;
            }else{
                return false;
            }
        }
        return j == popped.size();
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-31.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-31.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

每个数至多入栈和出栈一次。若全部压完才弹出，栈中会有 n 项。
