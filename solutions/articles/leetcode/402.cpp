class Solution {
public:
    string removeKdigits(string num, int k) {
        string stk;

        for (char c : num) {
            while(!stk.empty() && c < stk.back() && k > 0) {
                stk.pop_back();
                k--;
            }
            stk.push_back(c);
        }

        while(k > 0) {
            stk.pop_back();
            k--;
        }

        int i = 0;
        while(i < stk.size() && stk[i] == '0') i++;
        string ans = stk.substr(i);
        return ans.empty() ? "0" : ans;
    }
};
