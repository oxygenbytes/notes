class Solution {
    int ans = INT_MIN;
    int dfs(TreeNode* root) {
        if (!root) return 0;

        int lMax = max(dfs(root->left), 0);
        int rMax = max(dfs(root->right),0);
        ans = max(ans, lMax + rMax  + root->val);
        return max(lMax, rMax) + root->val;
    }

public:
    int maxPathSum(TreeNode* root) {
        dfs(root);
        return ans;
    }
};
