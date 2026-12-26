class Solution {
public:
    int calculate(string s) {
        stack<int> stk;

        int num = 0;
        char op = '+';

        s += '+';

        for (int i = 0;i < s.size();i++) {
            char c = s[i];

            if (c == ' ') {
                continue;
            }

            if (isdigit(c)) {
                num = num * 10 + (c - '0');
            }

            if (!isdigit(c)) {
                if (op == '+') {
                    stk.push(num);
                } else if (op == '-') {
                    stk.push(-num);
                } else if (op == '*')  {
                    int top = stk.top();
                    stk.pop();
                    stk.push(top * num);
                } else if (op == '/') {
                    int top = stk.top();
                    stk.pop();
                    stk.push(top / num);
                }

                op = c;
                num = 0;
            }
        }

        int res = 0;
        while(stk.size()) {
            res += stk.top();
            stk.pop();
        }
        return res;
    }
};
