class Solution{
public:
    int minDepth(TreeNode* root){
        if(!root) return 0;
        int left = minDepth(root->left);
        int right = minDepth(root->right);
        // 最小深度是从根节点到最近叶子节点的最短路径上的节点数量。
        if(!left || !right) return left + right + 1;
        return min(left, right) + 1;
    }
};
