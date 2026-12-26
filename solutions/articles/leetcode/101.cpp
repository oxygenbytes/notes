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
class Solution {
public:
    bool isSymmetric(TreeNode* root) {
        if(!root) return true;
        if(!root->left && !root->right) return true;
        if(!root->left || !root->right) return false;
        return symmetric(root->left, root->right);
    }

    bool symmetric(TreeNode* le, TreeNode* ri){
        if(!le && !ri) return true;
        if(!le || !ri) return false;
        if(le->val != ri->val) return false;
        return symmetric(le->left, ri->right)
            && symmetric(le->right, ri->left);
    }
};
