class Solution {
public:
    bool isValid(string s) {
        if (s.size() % 2 != 0) return false;

        stack<char> stk;

        for (int i = 0;i < s.size();i++) {
            if (s[i] == '{' || s[i] == '[' || s[i] == '(')  stk.push(s[i]);
            else {
                if (stk.empty()) return false;

                char top = stk.top();
                switch (s[i]) {
                case '}':
                    if (top == '{') stk.pop();
                    else return false;
                    break;
                case ']':
                    if (top == '[') stk.pop();
                    else return false;
                    break;
                case ')':
                    if (top == '(') stk.pop();
                    else return false;
                    break;
                }
            }
        }

        return stk.empty();
    }
};
