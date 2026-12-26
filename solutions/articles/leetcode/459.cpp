class Solution {
public:
    bool repeatedSubstringPattern(string s) {
        int n = s.size();
        // next数组
        vector<int> next(n);
        next[0] = -1;
        int j = -1;
        // 注意i从1开始
        for(int i = 1;i < n;i++){
          while(j > -1 && s[i] != s[j+1]) j = next[j];
          if(s[i] == s[j+1]) j++;
          next[i] = j;
        }
        // next[n-1] - 1 减1是因为从-1开始计算
        return next[n-1] != -1 && n % (n - next[n-1] - 1) == 0;
    }
};
