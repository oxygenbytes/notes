class Solution {
public:
    double myPow(double x, int n) {
        double ans = 1;
        long long b = abs(static_cast<long long>(n));
        while(b){
            if(b & 1) ans = ans * x;
            x = x * x;
            b >>= 1;
        }
        if(n < 0) ans = 1 / ans;
        return ans;
    }
};
