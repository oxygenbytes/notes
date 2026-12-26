class Solution {
public:
    // 这个题是找最小值，而不是找旋转数组转折点
    int findMin(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;
        while(left < right){
            int mid = left + right >> 1;
            if(nums[mid] <= nums.back()) right = mid;
            else left = mid + 1;
        }
        return nums[left];
    }
};
