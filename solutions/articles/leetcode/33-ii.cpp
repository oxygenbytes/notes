class Solution {
public:
    int search(vector<int>& nums, int target) {
        int le = 0, ri = nums.size() -1 ;

        while(le < ri) {
            int mid = le + (ri - le) / 2;
            if (nums[mid] <= nums.back()) ri = mid;
            else le = mid + 1;
        }

        int lo, hi;
        if (nums.back() >= target) lo = le, hi = nums.size() - 1;
        else lo = 0, hi = le - 1;

        while(lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] >= target) hi = mid;
            else lo = mid + 1;
        }

        return nums[lo] == target ? lo : -1;
    }

};
