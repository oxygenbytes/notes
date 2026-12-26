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
    bool isValidBST(TreeNode* root) {
        return valid(root, nullptr, nullptr);
    }
    bool valid(TreeNode* root, int* min_val, int* max_val){
        if(!root) return true;
        if((min_val && root->val <= *min_val)
            || max_val && root->val >= *max_val) return false;

        return valid(root->left, min_val, &root->val)
            && valid(root->right, &root->val, max_val);
    }
};
