class Solution {

    vector<vector<int>> res;
    vector<int> cur;
    vector<bool> visited;

public:

    vector<vector<int>> permute(vector<int>& nums) {
        if (nums.size() == 0) return res;

        visited = vector<bool>(nums.size(), false);

        vector<int> path;
        backtrack(nums, 0);

        return res;
    }

    void backtrack(vector<int>& nums, int level) {
        if (level == nums.size()) {
            res.push_back(cur);
            return ;
        }

        for (int i = 0;i < nums.size(); i++) {
            if (!visited[i]) {
                visited[i] = true;
                cur.push_back(nums[i]);
                backtrack(nums, level+1);
                cur.pop_back();
                visited[i] = false;
            }
        }
    }
};
