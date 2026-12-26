class Solution {
    vector<vector<int>> dir = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};
    int m;
    int n;

public:
    int numIslands(vector<vector<char>>& grid) {
        m = grid.size(), n = grid[0].size();

        int res = 0;

        for (int i = 0; i < m;i++) {
            for (int j = 0;j < n;j++) {
                if (grid[i][j] == '1') dfs(grid, i, j), res++;
            }
        }

        return res;
    }

    void dfs(vector<vector<char>>& grid, int x, int y) {
        if (x < 0 || y < 0 || x >= m || y >= n || grid[x][y] == '0') return ;

        grid[x][y] = '0';

        for (int i = 0;i < 4;i++) {
            dfs(grid, x + dir[i][0], y + dir[i][1]);
        }

    }
};
