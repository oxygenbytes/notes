---
title: "[8] 字符串转换整数 (atoi)"
date: 2021-02-22
path: leetcode/8字符串转换整数-atoi
topic: 字符串
tags:
  - LeetCode
draft: false
visualization: leetcode/8
---

## 题目

[原题 ↗](https://leetcode.cn/problems/string-to-integer-atoi/)

实现 myAtoi。先跳过开头的空格，读一个可选的正负号，再连续读十进制数字。遇到其他字符就停，没读到数字返回 0。超出 32 位有符号整数范围时，返回对应的上界或下界。

> 输入　`s = " -42x7"`
>
> 输出　`-42`
>
> 负号后读到 42，遇到 x 就停下，后面的 7 不参与转换。

**范围**　0 ≤ s.length ≤ 200，s 由英文字母（大写和小写）、数字（0-9）、' '、'+'、'-' 和 '.' 组成。

<details>
<summary>其他示例</summary>

- `s = "42"` → `42`
- `s = "   -42"` → `-42`
- `s = "4193 with words"` → `4193`
- `s = "words and 987"` → `0`
- `s = "-91283472332"` → `-2147483648`

</details>

## 解题思路

跳过前导空格后处理符号，读到第一个非数字就停。注意正负整数的边界相差 1。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/leetcode/8.json)

## 代码实现

### C++ 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/8.cpp)

```cpp
class Solution {
public:
    int myAtoi(string s) {
        int i = 0;
        int n = s.size();
        long long int res = 0;
        while(i < n && s[i] == ' ') i++;
        bool neg = false;
        if(i < n && (s[i] == '-' || s[i] == '+')) {
            if (s[i] == '-') {
                neg = true;
            }
            i++;
        }

        while(i < n && '0' <= s[i] && s[i] <= '9') {
            res = res * 10 + (s[i] - '0');
            if(res > INT_MAX) {
                if(!neg) return INT_MAX;
                else return INT_MIN;
            }
            i++;
        }
        if (neg) return -res;
        return res;
    }
};
```

### 早期写法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/leetcode/8.early.cpp)

```cpp
class Solution {
public:
    int myAtoi(string s) {
        if(!s.length()) return 0;

        int i = 0;
        while(s[i] == ' ') i++;
        bool flag = true;
        if(s[i] == '+')  flag = true, i++;
        else if(s[i] == '-') flag = false, i++;
        s = s.substr(i);
        long long int ans = 0;

        for(int k = 0;k < s.size();k++){
            if(s[k] - '0' <= 9 && s[k] - '0' >= 0) continue;
            else if(k) s = s.substr(0, k);
            else return 0;
        }

        for(int j = 0;j < s.size();j++){
            ans = ans * 10;
            ans += s[j] - '0';
            if(ans > INT_MAX) {
                if(flag) return INT_MAX;
                else return INT_MIN;
            }
        }

        return flag ? ans : -ans;
    }
};
```

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

从左往右读，最多扫完全部字符，只维护符号和当前数值。
