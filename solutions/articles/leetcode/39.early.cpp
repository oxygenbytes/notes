class Solution {
public:
    vector<vector<int>> ans;
    vector<int> path;
    set<int> s;
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        if(candidates.empty()) return {};
        dfs(candidates, target, 0);
        return ans;
    }

    void dfs(vector<int>& candidates, int target, int start){
        if(target < 0) return ;

        if(target == 0){
            ans.push_back(path);
            return ;
        }

        for(int i = start;i < candidates.size();i++){
            path.push_back(candidates[i]);
            dfs(candidates, target - candidates[i], i);
            path.pop_back();

        }
    }
};
