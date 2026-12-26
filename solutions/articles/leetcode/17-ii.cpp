class Solution {
    unordered_map<char, string> um = unordered_map<char, string>{
        {'2',"abc"}, {'3',"def"}, {'4',"ghi"}, {'5',"jkl"},
        {'6',"mno"}, {'7',"pqrs"}, {'8',"tuv"}, {'9',"wxyz"},
    };
    vector<string> ans;
    string path;
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};
        dfs(digits, 0);
        return ans;
    }

    void dfs(string digits, int idx) {
        if (digits.size() == idx) {
            ans.push_back(path);
            return ;
        }

        if(um.find(digits[idx]) == um.end()) {
            return ;
        }
        string letters = um[digits[idx]];
        for (auto letter : letters) {
            path.push_back(letter);
            dfs(digits, idx + 1);
            path.pop_back();
        }
    }
};
