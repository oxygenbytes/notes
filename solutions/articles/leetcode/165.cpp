class Solution {
public:
    int compareVersion(string version1, string version2) {
        int m = version1.size(), n = version2.size();
        int ptr1 = 0, ptr2 = 0;

        while(ptr1 < m || ptr2 < n) {
            int num1 = 0;
            while(ptr1 < m && version1[ptr1] != '.') {
                num1 = num1 * 10 + (version1[ptr1] - '0');
                ptr1++;
            }

            int num2 = 0;
            while(ptr2 < n && version2[ptr2] != '.') {
                num2 = num2 * 10 + (version2[ptr2] - '0');
                ptr2++;
            }

            if (num1 > num2) return 1;
            if (num1 < num2) return -1;

            ptr1++;
            ptr2++;
        }

        return 0;
    }
};
