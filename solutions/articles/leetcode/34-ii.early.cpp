class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        while(left < right){
            int mid = left + right + 1>> 1;
            if(nums[mid] <= target) left = mid;
            else right = mid - 1;
        }
        int temp = left;
        if(nums[temp] != target) return vector<int>{-1, -1};
        left = 0, right = nums.size() - 1;
        while(left < right){
            int mid = left + right >> 1;
            if(nums[mid] >= target) right = mid;
            else left = mid + 1;
        }

        return vector<int>{left, temp};
    }
};
