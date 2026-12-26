class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int sum = 0;
        for (auto num : nums) sum += num;

        if (sum % 2 != 0) return false;

        int target = sum / 2;

        vector<int> dp(target+1, false);

        dp[0] = true;

        for (int i = 0;i < nums.size();i++) {

            for (int j = target; j >= nums[i];j--) {
                dp[j] = dp[j] || dp[j - nums[i]];
                if (dp[target]) return true;
            }
        }

        return dp[target];
    }
};
