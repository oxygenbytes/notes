class Solution {
    unordered_map<int, bool> um;
    int target;
    bool find = false;
public:
    bool findTarget(TreeNode* root, int k) {
        target = k;
        dfs(root);
        return find;
    }

    void dfs(TreeNode* root){
        if (root == nullptr) return ;

        dfs(root->left);

        if (um.find(target - root->val) != um.end()) {
            find = true;
            return ;
        }
        um[root->val] = true;

        dfs(root->right);
    }
};
