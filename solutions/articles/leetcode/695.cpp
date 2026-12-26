class Solution {
    vector<vector<int>> dir = {
        {-1, 0}, {0,1}, {1, 0}, {0, -1}
    };
    vector<vector<bool>> used;
    int m, n;
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        m = grid.size();
        n = grid[0].size();

        used = vector<vector<bool>>(m, vector<bool>(n));

        int ans = 0;
        for (int i = 0;i < m;i++) {
            for (int j = 0;j < n;j++) {
                if (grid[i][j] == 1) {
                    int area = 0;
                    dfs(grid, i, j, area);
                    ans = max(ans, area);
                }
            }
        }

        return ans;
    }

    void dfs(vector<vector<int>>& grid, int x, int y, int& area) {
        area += 1;

        used[x][y] = true;
        for (int i = 0;i < 4;i++) {
            int xx = x + dir[i][0];
            int yy = y + dir[i][1];

            if (xx < m && xx >= 0 && yy < n && yy >= 0 && !used[xx][yy] && grid[xx][yy] == 1) {
                dfs(grid, xx, yy, area);
            }
        }
    }
};
