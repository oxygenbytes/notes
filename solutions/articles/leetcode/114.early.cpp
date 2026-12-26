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

/*

1.  1
   / \
  2   5
 / \   \
3   4   6

2.  1
     \
      2
     / \
    3   4
         \
          5
           \
            6

3.  1
     \
      2
       \
        3
         \
          4
           \
            5
             \
              6
*/

class Solution {
public:
    void flatten(TreeNode* root) {
        auto now = root;
        while(now){
          if(now->left){
            TreeNode* p = now->left;
            while(p->right) p = p->right;
            p->right = now->right;
            now->right = now->left;
            now->left = nullptr;
          }
          now = now->right;
        }
    }
};
