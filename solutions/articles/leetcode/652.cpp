class Solution {
    unordered_map<string, int> hash;
    vector<TreeNode*> ans;

public:

    string dfs(TreeNode* root) {
        if (!root) return "#";

        string left = dfs(root->left);
        string right = dfs(root->right);

        string tree = to_string(root->val) + "," + left + "," + right;

        hash[tree] ++;
        if (hash[tree] == 2) {
            ans.push_back(root);
        }
        return tree;
    }

    vector<TreeNode*> findDuplicateSubtrees(TreeNode* root) {
        dfs(root);
        return ans;
    }
};
