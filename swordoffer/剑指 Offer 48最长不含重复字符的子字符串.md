---
title: "[剑指 Offer 48] 最长不含重复字符的子字符串"
date: 2021-02-18
path: swordoffer/剑指-offer-48最长不含重复字符的子字符串
topic: 双指针与滑动窗口
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/48
---

## 题目

[原题 · LCR 167 招式拆解 I ↗](https://leetcode.cn/problems/zui-chang-bu-han-zhong-fu-zi-fu-de-zi-zi-fu-chuan-lcof/)

请从字符串中找出一个最长的不包含重复字符的子字符串，计算该最长子字符串的长度。

> 输入　`s = "abba"`
>
> 输出　`2`
>
> 第二个 b 进来后，只移走 a 还不够，还得移走第一个 b。最长的 ab 和 ba 都有两个字符。

**范围**　s.length ≤ 40000。

<details>
<summary>其他示例</summary>

- `"abcabcbb"` → `3`
- `"bbbbb"` → `1`
- `"pwwkew"` → `3`

</details>

## 解题思路

右端读入一个字符并增加计数。如果它在窗口中出现两次，就持续移动左端，直到只剩一个。每次恢复合法后更新最大长度。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/48.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-48.cpp)

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int n = s.size();

        unordered_map<char, int> mp;
        int res = 0;
        for(int i = 0, j = 0;j < s.size();j++){
            mp[s[j]]++;
            while(mp[s[j]] > 1){
                mp[s[i]]--;
                i++;
            }
            res = max(res, j - i + 1);
            //cout<<i<<" "<<j<<" "<<res<<endl;
        }
        return res;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-48.cpp)

## 复杂度分析

**时间**　平均 `O(n)`。

**额外空间**　`O(min(n,Σ))`。

窗口两端只前进，每个字符最多进出各一次，计数表的键数不超过字符集大小 Σ。
