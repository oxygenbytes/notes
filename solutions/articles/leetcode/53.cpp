class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int ans = INT_MIN;
        int pre = 0, cur = 0;

        for (auto num : nums) {
            cur = pre >= 0 ? pre + num : num;
            ans = max(ans, cur);
            pre = cur;
        }
        return ans;
    }
};
