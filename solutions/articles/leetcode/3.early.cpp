class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        const int n = s.length();

        int ans = 0;
        int left = 0;
        unordered_set<char> us;
        // windows [left, i] is the current result
        for(int i = 0;i < n;i++){
            while(us.find(s[i]) != us.end()) {
                us.erase(s[left]);
                left++;
            }
            ans = max(ans, i - left + 1);
            us.insert(s[i]);
        }
        return ans;
    }
};
