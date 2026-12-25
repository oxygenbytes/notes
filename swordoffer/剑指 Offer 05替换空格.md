---
title: "[剑指 Offer 05] 替换空格"
date: 2021-02-18
path: swordoffer/剑指-offer-05替换空格
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
请实现一个函数，把字符串 s 中的每个空格替换成"%20"。

示例 1：

输入：s = "We are happy."
输出："We%20are%20happy."

限制：

0 <= s 的长度 <= 10000
```

## 参考实现

```cpp
/*
* 剑指 Offer 05 替换空格
* 2021-02-18 11:28:56
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    string replaceSpace(string s) {
        string res;

        for(int i = 0;i < s.size();i++)
            if(s[i] == ' ')
                res += "%20";
            else
                res += s[i];
        return res;
    }
};

     
```

## Go 解法

```go
import "strings"

func replaceSpace(s string) string {
	// return strings.Replace(s, " ", "%20", -1)
	return strings.ReplaceAll(s, " ", "%20")
}
```

## JavaScript 解法

```js
var replaceSpace = function (s) {
    const replaceStr = '%20';
    let res = '';

    for (let i = 0; i < s.length; i++) {
        if (s[i] == ' ') res += replaceStr;
        else res += s[i];
    }
    return res;
};
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-05.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-05.cpp) · [Go](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-05.go) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-05.js)
