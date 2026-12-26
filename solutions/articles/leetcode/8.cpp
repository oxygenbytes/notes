class Solution {
public:
    int myAtoi(string s) {
        int i = 0;
        int n = s.size();
        long long int res = 0;
        while(i < n && s[i] == ' ') i++;
        bool neg = false;
        if(i < n && (s[i] == '-' || s[i] == '+')) {
            if (s[i] == '-') {
                neg = true;
            }
            i++;
        }

        while(i < n && '0' <= s[i] && s[i] <= '9') {
            res = res * 10 + (s[i] - '0');
            if(res > INT_MAX) {
                if(!neg) return INT_MAX;
                else return INT_MIN;
            }
            i++;
        }
        if (neg) return -res;
        return res;
    }
};
