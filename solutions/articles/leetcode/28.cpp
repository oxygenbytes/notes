class Solution {
public:
    int strStr(string haystack, string needle) {
        int m = haystack.size();
        int n = needle.size();

        if(!n) return 0;
        vector<int> next(n);
        next[0] = -1;
        int j = -1;
        // next[i]是子串s[0..i]的最长相等前后缀的前缀最后一位的坐标
        for (int i = 1; i < n; i++) {
            while (j > -1 && needle[i] != needle[j + 1]) j = next[j];
            if (needle[i] == needle[j + 1]) j++;
            next[i] = j;
        }

        j = -1;
        for(int i = 0;i < m;i++){
          while(j > -1 && haystack[i] != needle[j+1]) j = next[j];
          if(haystack[i] == needle[j+1]) j++;
          if(j == n - 1)
            return i - n + 1;
        }
        return -1;
    }
};
