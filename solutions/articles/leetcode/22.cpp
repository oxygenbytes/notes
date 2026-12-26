class Solution {
    vector<string> ans;
public:
    vector<string> generateParenthesis(int n) {
        dfs(n, 0, 0, "");
        return ans;
    }

    void dfs(int n, int left, int right, string s) {
        if (left == n && right == n) {
            ans.push_back(s);
            return ;
        }

        if (left > n || right > n || right > left) {
            return ;
        }

        dfs(n, left+1, right, s + "(");
        dfs(n, left, right+1, s + ")");
    }
};
