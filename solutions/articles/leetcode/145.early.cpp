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
    vector<int> postorderTraversal(TreeNode* root) {
        if(!root) return {};

        stack<pair<TreeNode*,bool>> stk;
        auto ptr = root;
        vector<int> ans;

        while(stk.size() || ptr){
            if(ptr){
                // get into left
                stk.push(make_pair(ptr, false));
                ptr = ptr->left;
            }else{
                auto now = stk.top();stk.pop();
                if(now.second){ // back from right
                    ans.push_back(now.first->val);
                }else{ // go to right
                    stk.push(make_pair(now.first, true));
                    ptr = now.first->right;
                }
            }
        }
        return ans;
    }
};
