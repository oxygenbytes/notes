class Solution {
    unordered_map<long long, int> prefixCount;
    int target;

    int dfs(TreeNode* node, long long curSum) {
        if (!node) return 0;

        curSum += node->val;

        int count = prefixCount.count(curSum - target)
                    ? prefixCount[curSum - target]
                    : 0;

        prefixCount[curSum]++;

        count += dfs(node->left, curSum);
        count += dfs(node->right, curSum);

        prefixCount[curSum]--;

        return count;
    }

public:
    int pathSum(TreeNode* root, int targetSum) {
        target = targetSum;
        prefixCount[0] = 1;
        return dfs(root, 0LL);
    }
};
