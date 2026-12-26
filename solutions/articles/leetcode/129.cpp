class Solution {
    int res;
public:
    int sumNumbers(TreeNode* root) {
        this->res = 0;

        number(root, 0);

        return this->res;
    }

    void number(TreeNode* root, int pre) {
        if (!root) return ;

        int cur = root->val + pre * 10;

        if (!root->left && !root->right) {
            this->res += cur;
            return ;
        }

        number(root->left, cur);
        number(root->right, cur);
    }

};
