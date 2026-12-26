class Solution {
public:
    string countAndSay(int n) {
        string s = "1";

        for (int k = 1;k < n;k++) {
            string next = "";

            int i = 0;
            while (i < s.size()) {
                int j = i;
                while(j < s.size() && s[j] == s[i]) j++;
                next += to_string(j - i) + s[i];
                i = j;
            }
            s = std::move(next);
        }
        return s;
    }
};
