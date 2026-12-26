---
title: "[剑指 Offer 03] 数组中重复的数字"
date: 2021-02-18
path: swordoffer/剑指-offer-03数组中重复的数字
topic: 数组与排序
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/03
---

## 题目

[原题 · LCR 120 寻找文件副本 ↗](https://leetcode.cn/problems/shu-zu-zhong-zhong-fu-de-shu-zi-lcof/)

在一个长度为 n 的数组 nums 里，所有数字都在 0 到 n − 1 的范围内。数组中有些数字是重复的，找出任意一个重复的数字。

> 输入　`nums = [2, 3, 1, 0, 2, 5, 3]`
>
> 输出　`2 或 3`
>
> 2 和 3 都出现了两次。按下面的交换顺序，先找到的是 2。

**范围**　2 ≤ n ≤ 100000。

## 解题思路

看到数字 x，先看下标 x 的位置。如果那里已经存着 x，且当前位置不是 x，就找到了重复数。否则交换，让一个数归位。

比如开头的 `2`，把它和下标 `2` 处的 `1` 交换。现在 `2` 归位了，换过来的 `1` 还没归位，所以下标 `i` 先不动，继续交换。

走到下标 `4` 又遇到一个 `2`，而 `nums[2]` 已经是 `2` 了。两个位置上的值相同，直接返回。这个办法会改动原数组。如果要保留输入，可以用集合记录见过的数。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/03.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/03.cpp)

```cpp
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

### Go 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/go/leetcode/offer-03.go)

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

### Java 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/03.java)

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

### JavaScript 解法

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/articles/swordoffer/03.js)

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

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-03.cpp) · [C++ (swordoffer)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-03.cpp) · [Java](https://github.com/oxygenbytes/notes/blob/main/solutions/java/leetcode/offer-03.java) · [JavaScript](https://github.com/oxygenbytes/notes/blob/main/solutions/js/leetcode/offer-03.js)

## 复杂度分析

**时间**　`O(n)`。

**额外空间**　`O(1)`。

每次交换至少让一个数归位，归位的数不会再被换走。直接在原数组上交换，只用到下标和临时变量。
