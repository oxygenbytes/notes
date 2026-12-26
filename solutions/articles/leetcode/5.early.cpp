class Solution {
public:
    string str;
    string longestPalindrome(string s) {
        str = s;
        const int n = s.size();
        int len = 0, left, right;

        for(int i = 0;i < n;i++) {
            int x = i, y = i;
            int a = aux(x, y);
            if (a > len) {
                len = a;
                left = x;
                right = y;
            }
            x = i, y = i + 1;
            int b = aux(x, y);
            if (b > len) {
                len = b;
                left = x;
                right = y;
            }
        }
        return s.substr(left, right - left + 1);
    }

    int aux(int& left, int& right){
        const int n = str.size();
        while(left >= 0 && right < n && str[left] == str[right])
            left--, right++;
        left++;
        right--;
        return right - left + 1;
    }
};
