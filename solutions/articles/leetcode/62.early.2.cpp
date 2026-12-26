class Solution2 {
public:
    int uniquePaths(int m, int n) {
        vector<int> dp(n, 1);
        // if (!i || !j) dp[i] =  1;
        for(int i = 1;i < m;i++){
            for(int j = 1;j < n;j++){
                dp[j] += dp[j-1];
            }
        }

        return dp.back();
    }
};
