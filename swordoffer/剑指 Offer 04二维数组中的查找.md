---
title: "[剑指 Offer 04] 二维数组中的查找"
date: 2021-02-18
path: swordoffer/剑指-offer-04二维数组中的查找
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/04
---

## 题目

[原题 · LCR 121 寻找目标值 - 二维数组 ↗](https://leetcode.cn/problems/er-wei-shu-zu-zhong-de-cha-zhao-lcof/)

在一个 n × m 的二维数组中，每一行从左到右递增，每一列从上到下递增。请完成一个高效的函数，输入这样的一个二维数组和一个整数，判断数组中是否含有该整数。

> 输入　`grid = [[1, 3, 5], [7, 9, 11], [13, 15, 17]]，target = 9`
>
> 输出　`true`
>
> 从右上角的 5 开始，比 9 小，往下走到 11，再往左就找到了 9。

**范围**　0 ≤ n, m ≤ 1000，矩阵为空时返回 false。

## 解题思路

从右上角出发。当前值太大就排除整列，太小就排除整行。每次比较都能少看一行或一列。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/04.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-04.cpp)

```cpp
class Solution {
public:
    bool findNumberIn2DArray(vector<vector<int>>& matrix, int target) {
        int n = matrix.size();
        if(!n) return false;
        int m = matrix[0].size();
        if(!m) return false;
        int i = 0, j = m - 1;
        while(i < n && j >= 0){
            if(matrix[i][j] == target)
                return true;
            else if(matrix[i][j] < target)
                i++;
            else
                j--;
        }
        return false;
    }
};
```

### Go 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-04.go)

```go
func findNumberIn2DArray(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}

	for x, y := 0, len(matrix[0])-1; x < len(matrix) && y >= 0; {
		if matrix[x][y] == target {
			return true
		} else if matrix[x][y] > target {
			y--
		} else {
			x++
		}
	}
	return false
}
```

### JavaScript 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/04.js)

```js
var findNumberIn2DArray = function (matrix, target) {
    if (!matrix.length || !matrix[0].length) {
        return false;
    }

    for (let x = 0, y = matrix[0].length - 1; x < matrix.length && y >= 0;) {
        if (matrix[x][y] == target) return true;
        else if (matrix[x][y] < target) x++;
        else y--;
    }
    return false;
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-04.cpp) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-04.js)

## 复杂度分析

**时间**　`O(m+n)`。

**额外空间**　`O(1)`。

每步排除一行或一列，最多走 m + n − 1 步，只需两个下标。
