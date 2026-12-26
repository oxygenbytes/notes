class Solution {
public:
    int firstStableIndex(vector<int>& nums, int k) {
        int n = nums.size();

        vector<int> preMax(n, INT_MIN);
        int afterMin = INT_MAX;

        for (int i = 0;i < n;i++) {
            if (i == 0) preMax[i] = nums[i];
            else preMax[i] = max(preMax[i-1], nums[i]);
        }

        int minStableIdx = -1;
        for (int j = n - 1;j >= 0;j--) {
            if (j == n -1) afterMin = nums[j];
            else afterMin= min(afterMin, nums[j]);

            int stableVal = preMax[j] - afterMin;
            if (stableVal <= k) {
                minStableIdx = j;
            }
        }

        return minStableIdx;
    }
};
