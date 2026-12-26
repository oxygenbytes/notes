class Solution {
public:

    bool isPrefixString(string s, vector<string>& words) {
        string tmp;
        for (auto& w : words) {
            tmp += w;
            if (tmp.size() >= s.size()) {
                return tmp == s;
            }
        }
        return false;
    }
};
