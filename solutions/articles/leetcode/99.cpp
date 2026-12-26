class Solution
{
public:

    TreeNode* prev = nullptr;
    TreeNode* wrong1 = nullptr;
    TreeNode* wrong2 = nullptr;

    void recoverTree(TreeNode *root){
        dfs(root);

        if (wrong1 && wrong2) {
            int tmp = wrong1->val;
            wrong1->val = wrong2->val;
            wrong2->val = tmp;
        }
    }

    void dfs(TreeNode* root) {
        if (!root) return ;
        dfs(root->left);

        if (prev && root->val < prev->val) {

            if (wrong1 == nullptr) {
                wrong1 = prev;
            }
            wrong2 = root;
        }
        prev = root;
        dfs(root->right);
    }
};
