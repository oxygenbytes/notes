class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

        for(int i = 0;i < nums.size();i++){
            if(nums[i] > target) continue;
            if(binary_search(nums.begin() + i + 1, nums.end(), target - nums[i])) return {nums[i], target - nums[i]};
        }
        return {};
    }

};
