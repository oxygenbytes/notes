class Solution2 {
public:
    string longestPalindrome(string s) {
        if(s.size() < 2) return s;
        const int n = s.length();
        int maxLeft = 0;
        int maxLength = 1;
        vector<vector<bool>> dp(n,vector<bool>(n,false));

        for(int i = 0;i < n;i++){
            for(int j = 0;j < i;j++){
                if(s[i] == s[j] && ((i - j) <= 2 || dp[j+1][i-1])){
                    dp[j][i] = true;
                    if(i - j + 1 > maxLength){
                        maxLeft = j;
                        maxLength = i - j + 1;
                    }
                }
            }
        }
        return s.substr(maxLeft, maxLength);
    }
};
