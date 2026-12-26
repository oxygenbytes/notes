class Solution {
public:
    vector<int> findDiagonalOrder(vector<vector<int>>& mat) {
        int m = mat.size();
        int n = mat[0].size();

        vector<int> result(m * n, 0);
        int row = 0, col = 0;

        bool goingUp = true;
        for (int i = 0;i < m * n;i++) {
            result[i] =mat[row][col];

            if (goingUp) {
                if (col == n - 1) {
                    goingUp = false;
                    row++;
                } else if (row == 0) {
                    goingUp = false;
                    col++;
                } else {
                    row--;
                    col++;
                }
            } else {
                if (row == m - 1) {
                    goingUp = true;
                    col++;
                } else if (col == 0) {
                    goingUp = true;
                    row++;
                } else {
                    row++;
                    col--;
                }
            }
        }

        return result;
    }
};
