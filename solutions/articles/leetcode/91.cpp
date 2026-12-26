class Solution {
public:
    int numDecodings(string s) {
        vector<int> dp(s.size(), 0);

        if (s[0] == '0') return 0;
        dp[0] = 1;

        for (int i = 1;i < s.size();i++) {
            if (s[i] != '0') {
                dp[i] += dp[i-1];
            }

            int two = (s[i-1] - '0') * 10 + (s[i] - '0');
            if (two >= 10 && two <= 26) {

                dp[i] += (i >= 2 ? dp[i-2] : 1);
            }
        }

        return dp.back();
    }
};
