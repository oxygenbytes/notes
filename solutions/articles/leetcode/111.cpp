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
    int minDepth(TreeNode* root) {
        int ans = 0;
        if(!root) return ans;
        vector<int> cur;

        queue<TreeNode*> q;
        q.push(root);
        bool flag = true;
        while(q.size()){
            int n = q.size();
            if(!flag) break;
            ans ++ ;
            for(int i = n-1;i >= 0;i--){
                auto t = q.front();
                q.pop();
                if(!t->left && !t->right){
                    flag = false;
                    break;
                }
                if(t->left) q.push(t->left);
                if(t->right) q.push(t->right);
            }
        }
        return ans;
    }
};
