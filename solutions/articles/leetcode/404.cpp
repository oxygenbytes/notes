class Solution {
    int sum = 0;
public:
    int sumOfLeftLeaves(TreeNode* root) {
        if (!root) return 0;
        dfs(root, nullptr);
        return sum;
    }

    void dfs(TreeNode* root, TreeNode* lastNode) {
        if (!root) return ;

        dfs(root->left, root);

        if (!root->left && !root->right && lastNode && lastNode->left == root) {
            sum += root->val;
        }

        dfs(root->right, root);

    }
};
