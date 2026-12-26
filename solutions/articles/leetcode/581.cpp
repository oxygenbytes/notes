class Solution {
public:
    int findUnsortedSubarray(vector<int>& nums) {
        int n = nums.size();

        int left = -1, right = -1;

        int maxVal = INT_MIN, minVal = INT_MAX;

        for (int i = 0;i < n;i++) {
            maxVal = max(nums[i], maxVal);
            if (nums[i] < maxVal) right = i;
        }

        for (int j = n - 1;j >= 0;j--) {
            minVal = min(nums[j], minVal);
            if (nums[j] > minVal) left = j;
        }

        return right == -1 ? 0 : right - left + 1;
    }
};
