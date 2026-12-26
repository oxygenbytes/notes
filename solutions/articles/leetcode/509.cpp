class Solution {
public:
    int fib(int n) {
        if (n < 2) return n;

        int first = 0, second = 1;

        for (int i = 2;i <= n;i++) {
            int tmp = second;
            second = first + second;
            first = tmp;
        }

        return second;
    }
};
