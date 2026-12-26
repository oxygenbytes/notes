class Solution {
public:
    string countAndSay(int n) {
        string s = "1";

        for(int i = 0;i < n - 1;i++){
            string temp;
            for(int j = 0;j < s.size();j++){
                int k = j;
                while(k < s.size() && s[k] == s[j]) k++;
                temp += to_string(k - j) + s[j];
                j = k - 1; // after this line , will do i++
            }
            s = temp;
        }
        return s;
    }
};
