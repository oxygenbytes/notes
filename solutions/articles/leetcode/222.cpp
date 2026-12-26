class Solution {
public:
    int countNodes(TreeNode* root) {
        if (root == nullptr) return 0;

        int lh = 0, rh = 0;

        TreeNode* l = root->left;
        TreeNode* r = root->right;

        while(r) {
            r = r->right;
            rh++;
        }

        while(l) {
            l = l->left;
            lh++;
        }

        if (lh == rh) {
            return pow(2, rh + 1) - 1;
        }

        return countNodes(root->left) + countNodes(root->right) + 1;
    }

};
