class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        if(nums.empty() || nums.back() < target) return nums.size();
        int left = 0, right = nums.size() - 1;

        // oooooov.........
        // 左(侧最)右(节点)加一
        // .......vooooooo
        // 右(侧最)左(节点)不变
        while(left < right){
            int mid = left + right >> 1;
            if(nums[mid] >= target) right = mid;
            else left = mid + 1;
        }
        return left;
    }
};
