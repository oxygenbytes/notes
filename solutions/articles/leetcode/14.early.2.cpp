class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        int n = strs.size();

        if(n == 0)
          return "";

        size_t m = strs[0].length();

        for(int i = 1;i < n;i++){
          m = min(m, strs[i].length());
        }

        for(int s = 1;s <= m;s++){
          char c = strs[0][s-1];
          for(int i = 1;i < n;i++){ // start from s == 1
            if(strs[i][s-1] != c) // if not match , then get the result
              return strs[0].substr(0, s-1);
          }
        }

        return strs[0].substr(0, m);
    }
};
