class Codec {
public:

    string serialize(TreeNode* root) {
        string ans;
        s(root, ans);
        return ans;
    }

    void s(TreeNode* root, string& str) {
        if (!root) {
            str += "#,";
            return ;
        }

        str += to_string(root->val) +',';
        s(root->left, str);
        s(root->right, str);
    }

    TreeNode* deserialize(string data) {
        stringstream ss(data);
        return d(ss);
    }

    TreeNode* d(stringstream &ss) {
        string val;
        getline(ss, val, ',');

        if (val == "#" || val == "") {
            return nullptr;
        }
        TreeNode* root = new TreeNode(stoi(val));
        root->left = d(ss);
        root->right = d(ss);

        return root;
    }
};
