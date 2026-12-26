class Solution {
public:
    vector<vector<int>> generateMatrix(int n) {
        vector<vector<int>> matrix(n, vector<int>(n, 0));

        int dir[4][2] = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};

        int x = 0, y = 0;
        int idx = 1;
        for (int i = 1;i <= n * n;i++) {
            matrix[x][y] = i;
            int xx = x + dir[idx][0];
            int yy = y + dir[idx][1];

            if (xx < 0 || xx >= n || yy < 0 || yy >= n || matrix[xx][yy] != 0) {
                idx = (idx + 1) % 4;
                xx = x + dir[idx][0];
                yy = y + dir[idx][1];
            }
            x = xx;
            y = yy;
        }

        return matrix;
    }
};
