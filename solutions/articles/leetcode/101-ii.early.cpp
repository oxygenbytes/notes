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

        stack<TreeNode*> ls, rs;
        auto l = root->left, r = root->right;
        while(l || r || ls.size() || rs.size()){
            while(l && r){
                ls.push(l); l = l->left;
                rs.push(r); r = r->right;
            }
            if(l || r) return false;

            l = ls.top();ls.pop();
            r = rs.top();rs.pop();
            if(l->val != r->val) return false;
            l = l->right; r = r->left;
        }
        return true;
    }
};
