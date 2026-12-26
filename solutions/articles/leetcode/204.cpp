class Solution {
public:
    int countPrimes(int n) {
        vector<int> flag(n, true);

        for (int i = 2;i < sqrt(n);i++) {
            for (int j = 2;j * i < n;j++) {
                flag[i * j] = false;
            }
        }

        int res = 0;
        for (int i = 2;i < n;i++){
            if (flag[i]) res++;
        }

        return res;
    }
};
