class Solution {
public:
    int findTargetSumWays(vector<int>& nums, int target) {

        int sum = 0;
        for (auto num : nums) sum += num;

        if ((sum + target) % 2 != 0) return 0;

        if (sum < abs(target)) return 0;

        int bagSize = (sum + target) / 2;

        vector<int> dp(bagSize+1, 0);
        dp[0] = 1;

        for (int i = 0;i < nums.size();i++) {
            for (int j = bagSize;j >= nums[i];j--) {
                dp[j] += dp[j - nums[i]];
            }
        }
        return dp[bagSize];
    }
};
