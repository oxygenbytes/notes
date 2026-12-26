class Solution {
public:
    int findBottomLeftValue(TreeNode* root) {
        queue<TreeNode*> q;
        q.push(root);

        int res = root->val;

        while(q.size()) {
            int n = q.size();

            for (int i = 0;i < n;i++) {
                auto node = q.front();
                if (i == 0) res = node->val;
                q.pop();

                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
        }

        return res;
    }
};
