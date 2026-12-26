class Solution {

    vector<vector<int>> res;
    vector<int> cur;

public:

    vector<vector<int>> combine(int n, int k) {
        backtrack(n, k, 1);
        return res;
    }

    void backtrack(int n, int k, int idx) {
        if (cur.size() == k) {
            res.push_back(cur);
            return ;
        }

        for (int i = idx;i <= n; i++) {
            cur.push_back(i);
            backtrack(n, k, i+1);
            cur.pop_back();
        }
    }
};
