/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution2 {
public:
    int minDepth(TreeNode* root) {
        if(!root) return 0;
        int ans = INT_MAX;
        dfs(root, 1, ans);
        return ans;
    }
    void dfs(TreeNode* root, int depth, int& ans){
        if(!root->left && !root->right){
            if(depth < ans){
                ans = depth;
                return ;
            }
        }
        if(root->left)
            dfs(root->left, depth+1, ans);
        if(root->right)
            dfs(root->right, depth+1, ans);
    }
};
