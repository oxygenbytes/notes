class Solution {

public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int n = nums.size();

        int left = 0, right = 0;
        int window_sum = 0;
        int min_len = INT_MAX;

        while (right < n) {
            if (nums[right] >= target) {
                return 1;
            }
            window_sum += nums[right];
            while (window_sum >= target) {
                min_len = min(min_len, right - left + 1);
                window_sum -= nums[left];
                left++;
            }
            right++;
        }
        return min_len == INT_MAX ? 0 : min_len;
    }
};
