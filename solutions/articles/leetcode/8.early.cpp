class Solution {
public:
    int myAtoi(string s) {
        if(!s.length()) return 0;

        int i = 0;
        while(s[i] == ' ') i++;
        bool flag = true;
        if(s[i] == '+')  flag = true, i++;
        else if(s[i] == '-') flag = false, i++;
        s = s.substr(i);
        long long int ans = 0;

        for(int k = 0;k < s.size();k++){
            if(s[k] - '0' <= 9 && s[k] - '0' >= 0) continue;
            else if(k) s = s.substr(0, k);
            else return 0;
        }

        for(int j = 0;j < s.size();j++){
            ans = ans * 10;
            ans += s[j] - '0';
            if(ans > INT_MAX) {
                if(flag) return INT_MAX;
                else return INT_MIN;
            }
        }

        return flag ? ans : -ans;
    }
};
