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
    TreeNode* mergeTrees(TreeNode* root1, TreeNode* root2) {
        if(!root1 || !root2) return root1 ? cp(root1) : cp(root2);

        TreeNode* result = new TreeNode(root1->val + root2->val);
        result->left = mergeTrees(root1->left,root2->left);
        result->right = mergeTrees(root1->right, root2->right);
        return result;
    }
    TreeNode* cp(TreeNode* root){
        if(!root) return nullptr;
        TreeNode* result = new TreeNode(root->val);
        result->left = cp(root->left);
        result->right = cp(root->right);
        return result;
    }
};
