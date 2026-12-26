class Solution {
public:
    int maxProfit(vector<int>& prices) {
        if (prices.empty()) {
            return 0;
        }
        int res = INT_MIN;
        int min = INT_MAX;

        for (auto price : prices) {
            res = max(res, price - min);
            if (price < min) min = price;
        }

        if (res < 0) return 0;
        return res;
    }
};
