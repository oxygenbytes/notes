class Solution {
public:

    int lengthOfLongestSubstring(string s) {
        int ans = 0;
        int left = 0;
        unordered_set<char> us;
        for (int i = 0; i < s.size(); i++) {
            while (us.count(s[i])) {
                us.erase(s[left]);
                left++;
            }
            ans = max(ans, i - left + 1);
            us.insert(s[i]);
        }
        return ans;
    }
};
