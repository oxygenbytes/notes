class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        if (!root) return {};

        vector<int> result;

        queue<TreeNode*> q;
        q.push(root);

        while(q.size()) {
            int n = q.size();

            for (int i = 0; i < n;i++) {
                auto front = q.front();
                q.pop();

                if (i == n - 1) result.push_back(front->val);

                if (front->left) q.push(front->left);
                if (front->right) q.push(front->right);
            }
        }

        return result;
    }
};
