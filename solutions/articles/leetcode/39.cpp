class Solution {
    vector<vector<int>> ans;
    vector<int> path;
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        dfs(candidates, target, 0, 0);
        return ans;
    }

    void dfs(vector<int>& candidates, int target, int idx, int sum) {
        if (sum == target) {
            ans.push_back(path);
            return ;
        }

        if (sum > target) {
            return ;
        }
        for (int i = idx;i < candidates.size();i++) {
            path.push_back(candidates[i]);

            dfs(candidates, target, i, sum + candidates[i]);
            path.pop_back();
        }
    }
};
