class Solution2 {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        set<vector<int>> ans;

        sort(nums.begin(), nums.end());
        if(nums.size() < 3 || nums.front() > 0 || nums.back() < 0) return {};
        // nums has been sorted
        for(int k = 0;k < nums.size() - 2;k++){
            if(nums[k] > 0) break;
            int target = 0 - nums[k], i = k + 1, j = nums.size() - 1;
            while(i < j){
                if(nums[i] + nums[j] == target){
                    ans.insert({nums[k], nums[i], nums[j]});
                    while(i < j && nums[i] == nums[i+1]) i++;
                    while(i < j && nums[j] == nums[j-1]) j--;
                    ++i, --j;
                }else if(nums[i] + nums[j] < target){
                    ++i;
                }else
                    --j;
            }
        }
        return vector<vector<int>>(ans.begin(), ans.end());
    }
};
