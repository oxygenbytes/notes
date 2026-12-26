class Solution {
public:
    string decodeString(string s) {

        stack<int> numStk;
        stack<string> strStk;

        string curStr = "";
        int curNum = 0;

        for (int i = 0;i < s.size();i++) {
            if (isdigit(s[i])) {
                curNum = curNum * 10 + (s[i] - '0');
            }

            else if (s[i] == '[') {
                numStk.push(curNum);
                strStk.push(curStr);
                curNum = 0;
                curStr = "";

            } else if (s[i] == ']') {
                int k = numStk.top(); numStk.pop();
                string prev = strStk.top(); strStk.pop();
                string repeated = "";
                for (int i = 0; i < k;i++) repeated += curStr;
                curStr = prev + repeated;
            } else {
                curStr += s[i];
            }
        }

        return curStr;

    }
};
