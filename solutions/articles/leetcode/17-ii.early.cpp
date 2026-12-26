class Solution {
public:
    vector<string> letterCombinations(string digits) {
        string symbols[10] = {"", "", "abc", "def", "ghi",
                              "jkl", "mno", "pqrs", "tuv","wxyz"};

        vector<string> ans;
        if(digits.empty()) return ans;

        ans.push_back("");

        for(char ch : digits){
            int num = ch - '0';
            vector<string> new_ans;

            for(const string& str : ans){
                for(auto symbol : symbols[num]){
                    string temp = str + symbol;
                    new_ans.push_back(temp);
                }
            }
            ans.swap(new_ans);
        }
        return ans;
    }
};
