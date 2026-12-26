class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {

        if(nums.empty()) return {-1, -1};
        else if(nums.back() < target || nums.front() > target) return {-1, -1};

        int l = 0, r = nums.size() - 1;
        while(l < r){
            int mid = l + r + 1>> 1;
            if(nums[mid] <= target) l = mid; // nums[mid] <= target 的右边界
            else r = mid - 1;
        }

        int end;
        if(nums[l] != target) return {-1, -1};
        else end = l;

        l = 0, r = nums.size() - 1;
        while(l < r){
            int mid = l + r >> 1;
            if(nums[mid] >= target) r = mid; //  nums[mid] >= target 的左边界
            else  l = mid + 1;
        }
        int start = l;
        return {start, end};
    }
};
