---
title: "[剑指 Offer 12] 矩阵中的路径"
date: 2021-02-18
path: swordoffer/剑指-offer-12矩阵中的路径
topic: 搜索与回溯
tags:
  - SwordOffer
  - LeetCode
draft: false
visualization: swordoffer/12
---

## 题目

[原题 · LCR 129 字母迷宫 ↗](https://leetcode.cn/problems/ju-zhen-zhong-de-lu-jing-lcof/)

判断矩阵里是否有一条路径，能按顺序读出给定单词。路径可以从任意一格开始，每次向上下左右移动一格。一条路径不能重复经过同一个格子。

> 输入　`grid = [["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]]，word = "ABCCED"`
>
> 输出　`true`
>
> 从左上角向右走出 ABC，往下两格是 CE，再往左一步是 D。

**范围**　1 ≤ board.length ≤ 200，1 ≤ board[i].length ≤ 200。

<details>
<summary>其他示例</summary>

- `board = [["a","b"],["c","d"]], word = "abcd"` → `false`

</details>

## 解题思路

从与首字母相同的格子出发，沿上下左右找下一个字符。同一路径不能重用格子，某条路走不通就撤销标记再换方向。

## 交互图解

[分步示例](https://github.com/oxygenbytes/notes/blob/main/visualizations/swordoffer/12.json)

## 代码实现

### 参考实现

[GitHub ↗](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/swordoffer/offer-12.cpp)

```cpp
class Solution {
public:
    bool exist(vector<vector<char>>& board, string& word) {
        for(int i = 0;i < board.size();i++){
            for(int j = 0;j < board[0].size();j++){
                if(board[i][j] == word[0]){
                    if(dfs(board, word, 0,  i, j))
                        return true;
                }
            }
        }
        return false;
    }
    int dx[4] = {-1, 0, 1, 0};
    int dy[4] = {0, 1, 0, -1};
    bool dfs(vector<vector<char>>& board, string& word,int len, int x, int y){
        if(len == word.size()  - 1 && board[x][y] == word[len])
            return true;

        if(board[x][y] != word[len]) return false;

        char temp = board[x][y];
        board[x][y] = '@';
        for(int i = 0;i < 4;i++){
            int a = x + dx[i], b = y + dy[i];
            if(a >= 0 && a < board.size() &&  b >= 0 &&  b < board[0].size() && board[a][b] != '@')
                if(dfs(board, word, len+1, a, b)) return true;
        }
        board[x][y] = temp;
        return false;
    }
};
```

历史源码　[C++ (Leetcode)](https://github.com/oxygenbytes/notes/blob/main/solutions/cpp/leetcode/offer-12.cpp)

## 复杂度分析

**时间**　`O(mn·3ᴸ)`。

**额外空间**　`O(L)`。

每格都能作为起点，第一步至多四种选法，接下来不能原路返回。原地标记后恢复，栈深最多是单词长度 L。
