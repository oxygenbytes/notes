class Solution {
public:
    vector<vector<int>> ans;
    vector<int> cur;
    vector<vector<int>> subsets(vector<int>& nums) {
        dfs(0, nums);
        return ans;
    }
    // 子集、组合类问题，无关顺序，关键是用一个 start 参数来对数组进行筛选
    void dfs(int start, vector<int>& nums){
        ans.push_back(cur);
        for(int i = start;i < nums.size();i++){
            cur.push_back(nums[i]);
            dfs(i+1, nums);
            cur.pop_back();
        }
    }
};
