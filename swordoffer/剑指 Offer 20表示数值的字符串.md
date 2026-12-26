---
title: "[剑指 Offer 20] 表示数值的字符串"
date: 2021-02-18
path: swordoffer/剑指-offer-20表示数值的字符串
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/20
---

## 题目

[原题 · LCR 138 有效数字 ↗](https://leetcode.cn/problems/biao-shi-shu-zhi-de-zi-fu-chuan-lcof/)

请实现一个函数，判断字符串是否表示数值，包括整数和小数。小数点两侧至少有一侧要有数字。可以带前导符号，也可以用 e 或 E 接一个带可选符号的整数表示指数。

> 输入　`s = "-1.2e+3"`
>
> 输出　`true`
>
> −1.2 是小数，e 后面的 +3 是带符号的整数，两段都符合要求。

**范围**　有效数字可带正负号和小数点，指数部分必须是整数。首尾允许空格。

## 解题思路

去掉两端的空格，分开检查符号、数字、小数点与指数。小数点只能在指数前出现一次，指数前要有数字，后面必须是带可选符号的整数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/20.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-20.cpp)

```cpp
/*
    先去除行首和行尾空格；
    行首如果有一个正负号，直接忽略；
    如果字符串为空或只有一个'.'，则不是一个合法数；
    循环整个字符串，去掉以下几种情况：
    (1) '.'或'e'多于1个;
    (2) '.'在'e'后面出现；
    (3) 'e'后面或前面为空，或者'e'前面紧跟着'.'；
    (4) 'e'后面紧跟着正负号，但正负号后面为空；
    剩下的情况都合法；
 */
class Solution {
public:
    bool isNumber(string s) {
        int i = 0;
        while (i < s.size() && s[i] == ' ') i ++ ;
        int j = s.size() - 1;
        while (j >= 0 && s[j] == ' ') j -- ;
        if (i > j) return false;
        s = s.substr(i, j - i + 1);

        if (s[0] == '-' || s[0] == '+') s = s.substr(1);
        if (s.empty() || s[0] == '.' && s.size() == 1) return false;

        int dot = 0, e = 0;
        for (int i = 0; i < s.size(); i ++ )
        {
            if (s[i] >= '0' && s[i] <= '9');
            else if (s[i] == '.')
            {
                dot ++ ;
                if (e || dot > 1) return false;
            }
            else if (s[i] == 'e' || s[i] == 'E')
            {
                e ++ ;
                if (i + 1 == s.size() || !i || e > 1 || i == 1 && s[0] == '.') return false;
                if (s[i + 1] == '+' || s[i + 1] == '-')
                {
                    if (i + 2 == s.size()) return false;
                    i ++ ;
                }
            }
            else return false;
        }
        return true;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-20.cpp)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(n)`。

去空格、处理符号和扫描数字都是线性操作。这里 substr 会另存一份字符串。
