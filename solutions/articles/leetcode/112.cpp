class Solution {
    int targetSum;
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        if (!root->left && !root->right) return targetSum == root->val;

        bool lh = hasPathSum(root->left, targetSum - root->val);
        bool rh = hasPathSum(root->right, targetSum- root->val);

        return lh ? lh : rh;
    }
};
