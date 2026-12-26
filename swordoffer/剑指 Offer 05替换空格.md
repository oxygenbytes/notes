---
title: "[剑指 Offer 05] 替换空格"
date: 2021-02-18
path: swordoffer/剑指-offer-05替换空格
topic: 字符串
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/05
---

## 题目

[现行题 · LCR 122 路径加密 ↗](https://leetcode.cn/problems/ti-huan-kong-ge-lcof/)

请实现一个函数，把字符串 s 中的每个空格替换成 %20。这里保留剑指 Offer 的原题和写法。现行 LCR 122 改为把路径中的点号换成空格。

> 输入　`s = "a b"`
>
> 输出　`"a%20b"`
>
> a 和 b 之间有一个空格，把这个空格换成三个字符 `%20`，长度增加 2。

**范围**　0 ≤ s 的长度 ≤ 10000。

<details>
<summary>其他示例</summary>

- `s = "We are happy."` → `"We%20are%20happy."`

</details>

## 解题思路

从左到右读原串，普通字符直接追加到结果，空格就追加三个字符 %20，不在原串中反复挪动后缀。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/05.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-05.cpp)

```cpp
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

### Go 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/05.go)

```go
import "strings"

func replaceSpace(s string) string {
	// return strings.Replace(s, " ", "%20", -1)
	return strings.ReplaceAll(s, " ", "%20")
}
```

### JavaScript 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-05.js)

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

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-05.cpp) · [Go](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-05.go)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

每个字符只读一次，最多追加三个字符。C++ 除返回的字符串外只用下标，结果自身占 `O(n)`。
