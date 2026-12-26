class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) {
        int n = triangle.size();

        vector<vector<int>> dp(n, vector<int>(n, 0));

        for(int i = 0;i < n;i++){  // 状态转移由位置决定，与triangle的数值无关
            for(int j = 0;j <= i;j++){
                dp[i][j] += triangle[i][j];
                if(!i) continue;
                else if(!j) dp[i][j] += dp[i-1][j];
                else if(i == j) dp[i][j] += dp[i-1][j-1];
                else dp[i][j] += min(dp[i-1][j-1], dp[i-1][j]);
            }
        }
        // for(int i = 0;i < n;i++){
        //     for(int j = 0; j <= i ;j++){
        //         cout<<dp[i][j]<<" ";
        //     }
        //     cout<<endl;
        // }
        return *min_element(dp[n-1].begin(), dp[n-1].end());
    }
};
