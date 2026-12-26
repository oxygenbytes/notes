/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    int ans = 0;
    int diameterOfBinaryTree(TreeNode* root) {
        dfs(root);
        return ans;
    }
    int dfs(TreeNode* root){ // return max length from root to his leaf
        if(!root) return -1;
        int l = dfs(root->left) + 1;
        int r = dfs(root->right) + 1;
        ans = max(ans, l + r);
        return max(l, r);
    }
};
