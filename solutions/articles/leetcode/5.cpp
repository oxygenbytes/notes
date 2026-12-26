class Solution {
public:
    string longestPalindrome(string s) {

        int lMin = 0, rMax = 0;
        for (int i = 0;i < s.size();i++) {
            int l = i, r = i;
            aux(s, l, r);
            if (r - l > rMax - lMin) {
                rMax = r, lMin = l;
            }
        }

        for (int i = 0; i < s.size() - 1;i++) {
            int l = i, r = i+1;
            aux(s, l, r);
            if (r - l > rMax - lMin) {
                rMax = r, lMin = l;
            }
        }

        return s.substr(lMin, rMax - lMin + 1);
    }

    void aux(string& s, int& i, int& j) {
        while (i >= 0 && j < s.size() && s[i] == s[j]) {
            i--,j++;
        }
        i++;
        j--;
    }
};
