class Solution {
public:
    int mySqrt(int x) {
        int left = 0, right = x;
        while(left < right){
            int mid = left + (right - left + 1LL) / 2;
            if(mid <= x / mid) left = mid;
            else right =  mid - 1;
        }
        return left;
    }
};
