class Solution {
public:
    vector<int> postorderTraversal(TreeNode* root) {
        vector<int> res;
        if (!root) return res;

        stack<pair<TreeNode*,bool>> stk;
        auto ptr = root;

        while(stk.size() || ptr) {
            if (ptr) {
                stk.push({ptr, false});
                ptr = ptr->left;
            } else {
                auto node = stk.top();
                stk.pop();

                if (!node.second) {
                    stk.push({node.first, true});
                    ptr = node.first->right;
                } else {
                    res.push_back(node.first->val);
                }
            }
        }

        return res;
    }
};
