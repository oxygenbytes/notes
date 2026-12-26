class Solution {
public:
    bool isValid(string s) {
        stack<char> stk;
        unordered_map<char, char> mp;
        mp['('] = ')';
        mp['{'] = '}';
        mp['['] = ']';

        for(int i = 0;i < s.length();i++){
            // 根据当前元素的分类的不同，做不同的判断处理
            if(!mp.count(s[i])){  // 如果当前元素是右括号，出栈
                if(stk.empty()) return false;
                else if(mp[stk.top()] != s[i]) return false;
                else stk.pop();
            }else{ // 如果当前元素是左括号，入栈
                stk.push(s[i]);
            }
        }
        return stk.size() == 0;
    }
};
