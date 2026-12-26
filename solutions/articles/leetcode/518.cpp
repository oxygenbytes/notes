class Solution {
public:
    int change(int amount, vector<int>& coins) {
        int n = coins.size();
        int m = amount;

        vector<unsigned long long> f(m+1);
        f[0] = 1;

        for (auto coin : coins) {
            for (int j = coin;j <= amount;j++) {
                f[j] = f[j] + f[j - coin];
            }
        }

        return f[amount];
    }
};
