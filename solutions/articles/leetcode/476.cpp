class Solution {
public:
    int findComplement(int num) {
        int res = 0;
        int t = 0;
/*
 * !是逻辑运算符(与||，&&是一类符号)，表示逻辑取反，可以把非0值变成0，把0值变为1
 * ~是位运算符（与|，&是一类符号），表示按位取反，在数值的二进制表示上，将0变为1，将1变为0
 */
        while(num){
            res += ( !(num & 1) ) << t;
            num >>= 1;
            t++;
        }
        return res;
    }
};
