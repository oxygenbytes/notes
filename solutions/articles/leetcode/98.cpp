class Solution {
    long long int pre = (long long int)(INT_MIN) * 2;
public:

    bool isValidBST(TreeNode* root) {
        if (root == nullptr) return true;

        bool l = isValidBST(root->left);
        if (l == false) return false;

        if (pre >= root->val) return false;
        pre = root->val;

        return isValidBST(root->right);
    }
};
