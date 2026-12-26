class Solution {
public:
    string addStrings(string num1, string num2) {
        string res;
        int carry = 0, sum = 0;
        int i = num1.size() - 1, j = num2.size() - 1;
        while (i >= 0 || j >= 0 || carry != 0) {
            int n1 = i >= 0 ? num1[i] - '0' : 0;
            int n2 = j >= 0 ? num2[j] - '0' : 0;
            sum = (n1 + n2 + carry) % 10;
            carry = (n1 + n2 + carry) / 10;
            res = to_string(sum) + res;
            i--;
            j--;
        }
        return res;
    }
};
