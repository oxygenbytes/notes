---
title: "[剑指 Offer 58-I] 翻转单词顺序"
date: 2021-02-18
path: swordoffer/剑指-offer-58-i翻转单词顺序
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/58-i
---

## 题目

[原题 · LCR 181 字符串中的单词反转 ↗](https://leetcode.cn/problems/fan-zhuan-dan-ci-shun-xu-lcof/)

输入一个英文句子，翻转句子中单词的顺序，但单词内字符的顺序不变。标点符号和普通字母一样处理。

> 输入　`s = "the  sky is blue"`
>
> 输出　`"blue is sky the"`
>
> 先取出四个单词，最后一个 blue 最先写回，单词之间只留一个空格。

**范围**　单词间可能有连续空格，首尾也可能有空格。结果中相邻单词之间只留一个空格。

<details>
<summary>其他示例</summary>

- `"  hello world!  "` → `"world! hello"`
- `"a good   example"` → `"example good a"`

</details>

## 解题思路

跳过空格，按单词边界截出每个词。反转单词数组后用一个空格连接，词内顺序不动。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/58-i.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-58-I.cpp)

```cpp
class Solution {
public:
    string reverseWords(string s) {
        if(s.size() <= 0)  return s;

        int pos;
        vector<string> ans;
        for(int i = 0, j = 0;i < s.size() && j <= s.size(); j++){
            if(s[i] == ' ')   i++;
            else if(s[j] == ' ' || j == s.size()){
                ans.push_back(s.substr(i, j - i));
                i = j+1;
            }
        }
        reverse(ans.begin(), ans.end());
        string res;

        for(int i = 0;i < ans.size();i++){
            if(i == 0) res += ans[i];
            else res += ' ', res += ans[i];
        }

        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-58-I.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

拆词、反转和拼接总共处理线性多个字符，临时数组保存所有单词。
