class Solution {
    int res = 0;
public:
    int widthOfBinaryTree(TreeNode* root) {
        if (!root) return 0;

        queue<pair<TreeNode*, unsigned long long int>> q;
        q.push(make_pair(root, 1));

        while(q.size()) {
            int n = q.size();

            unsigned long long int min_v = 0, max_v = 0;
            unsigned long long start_idx = q.front().second;

            for (int i = 0;i < n;i++) {
                auto front = q.front();
                q.pop();

                unsigned long long int cur_index = front.second - start_idx;

                if (i == 0) min_v = cur_index;
                if (i == n - 1) max_v = cur_index;

                if (front.first->left) q.push(make_pair(front.first->left, front.second * 2));
                if (front.first->right) q.push(make_pair(front.first->right, front.second * 2 + 1));
            }

            res = max(res, int(max_v - min_v) + 1);
        }

        return res;
    }
};
