class Solution {
public:
    int maxDepth(TreeNode* root) {
        if(!root) return 0;
        queue<TreeNode*> q;
        int ans = 0;
        TreeNode* ptr;
        q.push(root);
        while(!q.empty()){
            int n = q.size()-1;
            ans ++;
            for(int i = n;i >= 0;i-- ){
                ptr = q.front();q.pop();
                if(ptr->left) q.push(ptr->left);
                if(ptr->right) q.push(ptr->right);
            }
        }
        return ans;
    }
};
