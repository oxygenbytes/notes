class Solution {
public:
    int findMin(vector<int>& nums) {
        int n = nums.size();

        int left = 0, right = n - 1;

        while(left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] < nums[0]) right = mid;
            else left = mid + 1;
        }

        return left == n - 1 ? min(nums[0], nums[n-1]) : nums[left];
    }
};
