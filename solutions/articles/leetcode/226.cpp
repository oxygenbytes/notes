class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        if (!root->left && !root->right) return root;

        TreeNode* il = invertTree(root->left);
        TreeNode* ir = invertTree(root->right);

        auto tmp = ir;
        root->right = il;
        root->left = ir;

        return root;
    }
};
