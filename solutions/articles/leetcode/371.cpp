class Solution {
public:
    int getSum(int a, int b) {
        if(!b) return a;
        // 每轮循环b最后一位都会多一个0,最多循环32轮
        int sum = a ^ b, carry = (unsigned int)(a & b) << 1;
        return getSum(sum, carry);
    }
};
