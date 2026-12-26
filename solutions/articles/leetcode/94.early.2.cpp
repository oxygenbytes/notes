class Solution {
public:
    vector<int> ans;
    vector<int> inorderTraversal(TreeNode* root) {
        if(!root) return ans;

        stack<TreeNode*> stk;

        auto ptr = root;
        while(stk.size() || ptr){ // stk is not empty or ptr isn't nullptr
            if(ptr) stk.push(ptr), ptr = ptr->left ; // go to the left node
            else {
                ptr = stk.top();stk.pop();
                ans.push_back(ptr->val);
                ptr = ptr->right;
            }
        }
        return ans;
    }
};
