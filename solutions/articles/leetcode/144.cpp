class Solution {
public:
    vector<int> preorderTraversal(TreeNode* root) {
        if (!root) return vector<int>{};

        vector<int> res;
        stack<TreeNode*> stk;
        stk.push(root);

        while(!stk.empty()) {
            auto node = stk.top();

            res.push_back(node->val);
            stk.pop();

            if (node->right) {
                stk.push(node->right);
            }
            if (node->left) {
                stk.push(node->left);
            }
        }

        return res;
    }
};
