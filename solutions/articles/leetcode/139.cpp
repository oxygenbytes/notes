class Solution {
public:
    unordered_set<string> us;
    unordered_map<string, bool> exist;
    bool wordBreak(string s, vector<string>& wordDict) {
        us = unordered_set<string>(wordDict.begin(), wordDict.end());
        return dfs(s);
    }
    bool dfs(string s){
        if(exist.count(s)) return exist[s];

        if(us.count(s))  return exist[s] = true;

        for(int i = 0;i < s.size();i++){
            string temp = s.substr(0, i);
            if(us.count(temp)){
                if(dfs(s.substr(i)))
                    return exist[s] = true;
            }
        }
        return exist[s] = false;
    }
};
