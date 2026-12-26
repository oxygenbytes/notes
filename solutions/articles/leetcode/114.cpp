class Solution {
public:
    void flatten(TreeNode* root) {
        if (!root) return ;

        flatten(root->left);
        flatten(root->right);

        auto tmpRight = root->right;

        root->right = root->left;
        root->left = nullptr;

        auto ptr = root;
        while(ptr->right) ptr = ptr->right;

        ptr->right = tmpRight;
    }

};
