class Solution {
    int res = 0;
public:
    int diameterOfBinaryTree(TreeNode* root) {
        maxDepth(root);
        return res;
    }

    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        int lh = maxDepth(root->left);
        int rh =  maxDepth(root->right);
        res = max(lh + rh, res);
        return max(lh,rh) + 1;
    }
};
