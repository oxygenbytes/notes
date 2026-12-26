class Solution {
    vector<vector<string>> result;
    vector<string> board;

    unordered_set<int> usedCols;
    unordered_set<int> usedDiagPrimary;
    unordered_set<int> usedDiagSecondary;

public:
    vector<vector<string>> solveNQueens(int n) {
        board = vector<string>(n, string(n, '.'));
        dfs(0, n);
        return result;
    }

    void dfs(int row, int n) {
        if (row == n) {
            result.push_back(board);
            return ;
        }

        for (int col = 0; col < n;col++) {
            if (usedCols.count(col) ||
            usedDiagPrimary.count(row-col) ||
            usedDiagSecondary.count(row + col)) {
                continue;
            }

            board[row][col] = 'Q';
            usedCols.insert(col);
            usedDiagPrimary.insert(row - col);
            usedDiagSecondary.insert(row + col);

            dfs(row+1, n);

            board[row][col] = '.';
            usedCols.erase(col);
            usedDiagPrimary.erase(row - col);
            usedDiagSecondary.erase(row + col);
        }
    }
};
