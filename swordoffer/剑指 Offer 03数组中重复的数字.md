---
title: "[剑指 Offer 03] 数组中重复的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-03数组中重复的数字
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
---

## 题目

```text
找出数组中重复的数字。

在一个长度为 n 的数组 nums 里的所有数字都在 0～n-1 的范围内。数组中某些数字是重复的，但不知道有几个数字重复了，也不知道每个数字重复了几次。请
找出数组中任意一个重复的数字。

示例 1：

输入：
[2, 3, 1, 0, 2, 5, 3]
输出：2 或 3

限制：

2 <= n <= 100000
Related Topics 数组 哈希表
```

## 参考实现

```cpp
/*
* 剑指 Offer 03 数组中重复的数字
* 2021-02-18 11:26:59
* @author oxygenbytes
*/ 
#include "leetcode.h" 

class Solution {
public:
    int findRepeatNumber(vector<int>& nums) {
        int i = 0;
        while(i < nums.size()){
            if(nums[i] == i){
                i++;
                continue;
            }
            if(nums[i] == nums[nums[i]]) return nums[i];
            swap(nums[i], nums[nums[i]]);
        }
        return -1;
    }
};

```

## Go 解法

```go
func findRepeatNumber(nums []int) int {
	for i := 0; i < len(nums); i++ {
		for nums[i] != i {
			if nums[nums[i]] == nums[i] {
				return nums[i]
			}
			nums[nums[i]], nums[i] = nums[i], nums[nums[i]]
		}
	}
	return -1
}
```

## Java 解法

```java
class Solution {
    public int findRepeatNumber(int[] nums) {
        for (int i = 0;i < nums.length;i++) {
            while(nums[i] != i) {
                if (nums[i] == nums[nums[i]]) {
                    return nums[i];
                }
                swap(nums, i, nums[i]);
            }
        }
        return -1;
    }

    private static void swap(int[] nums, int i, int j) {
        int t = nums[i];
        nums[i] = nums[j];
        nums[j] = t;
    }
}
```

## JavaScript 解法

```js
let findRepeatNumber = function (nums) {
    for (let i = 0;i < nums.length;i++) {
        while (i != nums[i]) {
            if (nums[i] == nums[nums[i]]) {
                return nums[i];
            }
            swap(nums, i, nums[i]);
        }
    }
    return -1;
};

const swap = (nums, i, j) => {
    [nums[i], nums[j]] = [nums[j], nums[i]]
}
```

原始代码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-03.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-03.cpp) · [Go](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-03.go) · [Java](https://github.com/oxygenbytes/notes/blob/main/solutions/java/leetcode/offer-03.java) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-03.js)
