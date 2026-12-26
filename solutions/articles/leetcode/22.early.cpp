class Solution {
public:
    vector<string> ans;
    vector<string> generateParenthesis(int n) {
        dfs(n, n, "");
        return ans;
    }

    void dfs(int left, int right, string s){
        if(left > right) return ; // 是剩余数量

        if(left == 0){
            for(int i = 0;i < right;i++)
                s += ')';
            ans.push_back(s);
        }else{
            dfs(left -1, right, s + '(');
            dfs(left, right - 1, s + ')');
        }
    }
};
