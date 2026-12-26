class Solution {
public:
    int numDecodings(string s) {
        int n = s.length();
        if(n <= 0) return 0;
        vector<int> dp(n, 0);

        // 处理边界情况
        if(s[0] == '0') return 0;
        dp[0] = 1;
        // 根据状态进行分类讨论
        for(int i = 1;i < n;i++){
            if(s[i] == '0'){
                if(s[i-1] != '1' && s[i-1] != '2') return 0;
                if(i == 1) dp[i] = 1;
                else dp[i] = dp[i-2];
            }else if(s[i-1] == '1' || (s[i-1] == '2' && s[i] >= '1' && s[i] <= '6'))
                if(i == 1) dp[i] = dp[i-1] + 1;
                else dp[i] = dp[i-1] + dp[i-2];
            else dp[i] = dp[i-1];
        }
        return dp.back();
    }
};
