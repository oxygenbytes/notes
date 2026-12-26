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
    vector<int> preorderTraversal(TreeNode* root) {
        vector<int> ans;
        if(!root) return ans;

        stack<TreeNode*> stk;
        auto ptr = root;
        while(stk.size() || ptr){
            if(ptr) ans.push_back(ptr->val), stk.push(ptr), ptr = ptr->left;
            else ptr = stk.top(), stk.pop(), ptr = ptr->right;
        }
        return ans;
    }
};
