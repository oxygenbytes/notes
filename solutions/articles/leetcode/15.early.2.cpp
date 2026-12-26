class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {

        vector<vector<int>> ans;

        sort(nums.begin(), nums.end());
        if(nums.size() < 3 || nums.front() > 0 || nums.back() < 0) return {};
        // nums has been sorted
        for(int k = 0;k < nums.size() - 2;k++){
            if(nums[k] > 0) break; //剪枝
            if (k > 0 && nums[k] == nums[k - 1]) continue; // 判重
            int target = 0 - nums[k], i = k + 1, j = nums.size() - 1;
            while(i < j){
                if(nums[i] + nums[j] == target){
                    ans.push_back({nums[k], nums[i], nums[j]});
                    while(i < j && nums[i] == nums[i+1]) i++;
                    while(i < j && nums[j] == nums[j-1]) j--;
                    ++i, --j;
                }else if(nums[i] + nums[j] < target){
                    ++i;
                }else
                    --j;
            }
        }
        return ans;
    }
};
