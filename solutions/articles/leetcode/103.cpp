class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
        vector<vector<int>> res;
        if (!root) return res;

        vector<int> level;
        bool rev = false;

        queue<TreeNode*> q;
        q.push(root);

        while(q.size()) {
            int n = q.size() - 1;

            for (int i = n;i >= 0;i--) {

                auto node = q.front();
                q.pop();

                level.push_back(node->val);

                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }

            if (rev) {
                reverse(level.begin(),level.end());
            }
            rev = !rev;
            res.push_back(level);
            level.clear();
        }

        return res;
    }
};
