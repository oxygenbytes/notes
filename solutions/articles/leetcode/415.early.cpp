class Solution {
public:
    string addStrings(string num1, string num2) {
        string result;

        int i = num1.size() - 1;
        int j = num2.size() - 1;
        int carry = 0;
        while(i >= 0 || j >= 0 || carry != 0){
            int x = i >= 0 ? num1[i] - '0' : 0;
            int y = j >= 0 ? num2[j] - '0' : 0;

            int cur = (x + y + carry) % 10;
            carry = (x + y + carry) / 10;
            result.push_back('0' + cur);
            i--;
            j--;
        }
        reverse(result.begin(), result.end());
        return result;
    }
};
