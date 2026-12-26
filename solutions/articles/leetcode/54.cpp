class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        int m = matrix.size();
        int n = matrix[0].size();

        vector<int> ans;

        int dir[4][2] = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};
        vector<vector<bool>> vis(m, vector<bool>(n, false));
        int i = 0, j = 0;
        int d = 1;

        for (int k = 0;k < m * n;k++ ) {
            ans.push_back(matrix[i][j]);
            vis[i][j] = true;

            int a = dir[d][0] + i;
            int b = dir[d][1] + j;

            if (a < 0 || a >= m || b < 0 || b >= n || vis[a][b]) {
                d = (d + 1) % 4;

                a = dir[d][0] + i;
                b = dir[d][1] + j;
            }

            i = a, j = b;
        }

        return ans;
    }
};
