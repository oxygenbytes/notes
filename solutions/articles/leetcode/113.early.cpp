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
    vector<vector<int>> ans;
    vector<int> path;
    vector<vector<int>> pathSum(TreeNode* root, int targetSum) {
        if(!root) return ans;

        dfs(root, targetSum);
        return ans;
    }
    void dfs(TreeNode* root, int targetSum){
        if(!root) return ;

        targetSum -= root->val;
        path.push_back(root->val);
        if(!root->left && !root->right && targetSum == 0){

            ans.push_back(path);

        }
        dfs(root->left, targetSum);
        dfs(root->right ,targetSum);
        path.pop_back();
    }
};
