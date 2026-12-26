class Solution {
    unordered_map<int, int> um;
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        for (int i = 0; i < inorder.size();i++) {
            um[inorder[i]] = i;
        }
        return dfs(preorder, 0, preorder.size()-1, inorder, 0 ,inorder.size()-1);
    }

    TreeNode* dfs(
        vector<int>& preorder, int pBegin, int pEnd,
        vector<int>& inorder, int iBegin, int iEnd
    ) {
        if (pEnd < pBegin) {
            return nullptr;
        }

        TreeNode* root = new TreeNode(preorder[pBegin]);

        int iRootIdx = um[root->val];

        root->left = dfs(preorder, pBegin+1, iRootIdx - iBegin + pBegin, inorder, iBegin, iRootIdx-1);
        root->right = dfs(preorder, iRootIdx - iBegin + pBegin+1, pEnd, inorder, iRootIdx+1, iEnd);

        return root;
    }
};
