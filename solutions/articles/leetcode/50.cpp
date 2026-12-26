class Solution {
public:
    double myPow(double x, int n) {
        if (n < 0) {
            return 1 / pow(x, -static_cast<long long>(n));
        }
        return pow(x, n);
    }

    double pow(double x, long long int n) {
        if (n == 0) return 1;
        if (n == 1) return x;

        double half = pow(x, n / 2);

        if (n % 2 == 1) return half * half * x;
        return half * half;
    }
};
