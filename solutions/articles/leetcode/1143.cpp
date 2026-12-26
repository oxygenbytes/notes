class Solution {
public:
    int longestCommonSubsequence(string t1, string t2) {
        int m = t1.size(), n = t2.length() ;
        vector<vector<int>> dp(m+1, vector<int>(n+1, 0));

        for (int i = 1;i <= m;i++) {
            for (int j = 1; j <= n;j++) {
                if (t1[i-1] == t2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
                else dp[i][j] = max(dp[i][j-1], dp[i-1][j]);
            }
        }

        return dp.back().back();
    }
};
