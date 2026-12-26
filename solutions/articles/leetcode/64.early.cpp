class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        int m = grid.size();
        int n = grid[0].size();

        vector<vector<int>> dp(m, vector<int>(n, 0));

        for(int i = 0;i < m;i++){
            for(int j = 0;j < n;j++){
                if(!i && !j) dp[i][j] = grid[i][j];
                else if(!i) dp[i][j] = grid[i][j] + dp[i][j-1];
                else if(!j) dp[i][j] = grid[i][j] + dp[i-1][j];
                else dp[i][j] = min(dp[i][j-1], dp[i-1][j]) + grid[i][j];
            }
        }

        return dp.back().back();
    }
};
