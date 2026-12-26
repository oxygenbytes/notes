class Solution {
    vector<vector<int>> ans;
    vector<bool> visited;
    vector<int> path;
public:
    vector<vector<int>> permuteUnique(vector<int>& nums) {
        visited = vector<bool>(nums.size(), false);
        sort(nums.begin(), nums.end());
        dfs(nums, 0);
        return ans;
    }

    void dfs(vector<int>& nums, int total) {
        if (total == nums.size()) {
            ans.push_back(path);
            return ;
        }

        for (int i = 0; i < nums.size();i++) {
            if (visited[i]) continue;
            visited[i] = true;
            path.push_back(nums[i]);
            dfs(nums, total + 1);
            path.pop_back();
            visited[i] = false;

            while (i + 1 < nums.size() && nums[i] == nums[i+1]) i++;
        }
    }
};
