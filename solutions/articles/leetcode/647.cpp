class Solution {
public:
    int countSubstrings(string s) {
        int n = s.size();

        vector<vector<bool>> dp(n, vector<bool>(n, false));
        int res = 0;

        for (int i = 0; i < n;i++) {
            for (int j = 0;j <= i;j++) {
                if (i == j) dp[j][i] = true;
                else if (s[i] == s[j] && i - j == 1)  dp[j][i] = true;
                else if (s[i] == s[j] && dp[j+1][i-1]) dp[j][i] = true;
                else dp[j][i] = false;

                if (dp[j][i]) res++;
            }
        }

        return res;
    }
};
