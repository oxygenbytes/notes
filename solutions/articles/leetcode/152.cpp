class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int res = nums[0];
        int dpMin = nums[0];
        int dpMax = nums[0];

        for (int i = 1;i < nums.size();i++) {
            int preMin = dpMin, preMax = dpMax;

            dpMax = max({nums[i], preMin * nums[i], preMax * nums[i]});
            dpMin = min({nums[i], preMin * nums[i], preMax * nums[i]});

            res = max(res, dpMax);
        }

        return res;
    }
};
