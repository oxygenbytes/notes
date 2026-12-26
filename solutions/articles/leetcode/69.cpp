class Solution2 {
public:
    int mySqrt(int x) {
        int l = 0, r = x;
        while(l < r){
            int mid = l + r + 1ll >> 1;
            if(mid <= x / mid) l = mid; // 满足 (mid <= x / mid) 右边界
            else r = mid - 1;
        }
        return l;
    }
};
