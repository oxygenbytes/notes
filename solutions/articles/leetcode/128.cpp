class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> us(nums.begin(), nums.end());

        int res = 0;
        for (auto num : us) {
            if (us.find(num-1) == us.end()) {
                int cur = num, len = 1;
                while(us.find(cur+1) != us.end()) {
                    len++, cur++;
                }
                res = max(res, len);
            }
        }
        return res;
    }
};
