class Solution {
public:
    int minDepth(TreeNode* root) {
        if (!root) return 0;
        if (!root->left && !root->right) return 1;

        int mdl = minDepth(root->left);
        int mdr = minDepth(root->right);

        if (mdl == 0) return mdr + 1;
        if (mdr == 0) return mdl + 1;

        return min(mdl, mdr) + 1;
    }
};
