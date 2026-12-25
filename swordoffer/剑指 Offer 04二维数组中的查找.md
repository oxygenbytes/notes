---
title: "[剑指 Offer 04] 二维数组中的查找"
date: 2021-02-18
path: swordoffer/剑指-offer-04二维数组中的查找
topic: 二分查找
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
在一个 n * m 的二维数组中，每一行都按照从左到右递增的顺序排序，每一列都按照从上到下递增的顺序排序。请完成一个高效的函数，输入这样的一个二维数组和一个
整数，判断数组中是否含有该整数。

示例:

现有矩阵 matrix 如下：

[
 [1,   4,  7, 11, 15],
 [2,   5,  8, 12, 19],
 [3,   6,  9, 16, 22],
 [10, 13, 14, 17, 24],
 [18, 21, 23, 26, 30]
]

给定 target = 5，返回 true。

给定 target = 20，返回 false。

限制：

0 <= n <= 1000

0 <= m <= 1000

注意：本题与主站 240 题相同：https://leetcode-cn.com/problems/search-a-2d-matrix-ii/
Related Topics 数组 双指针
```

## 参考实现

```cpp
/*
* 剑指 Offer 04 二维数组中的查找
* 2021-02-18 11:28:36
* @author oxygenbytes
*/ 
#include "leetcode.h" 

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

## Go 解法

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

## JavaScript 解法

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

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-04.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-04.cpp) · [Go](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-04.go) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-04.js)
