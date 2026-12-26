// [ref]:https://zxi.mytechroad.com/blog/algorithms/binary-search/leetcode-4-median-of-two-sorted-arrays/
class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        int m = nums1.size();
        int n = nums2.size();

        if(m > n) return findMedianSortedArrays(nums2, nums1);
        const int k = (n + m + 1) / 2; // 左中位数


        int l = 0;int r = m;
        while(l < r){
            const int a = l + (r - l) / 2;
            const int b = k - a;

            if(nums1[a] < nums2[b-1]){
                l = a + 1;
            }else
                r = a;
        }

        const int a = l;
        const int b = k - l;

        const int c = max(a <= 0 ? INT_MIN : nums1[a-1],
                          b <= 0 ? INT_MIN : nums2[b-1]);

        if((m + n) % 2 == 1) return c;

        const int d = min(a >= m ? INT_MAX : nums1[a],
                          b >= n ? INT_MAX : nums2[b]);

        return (c + d) * 0.5;
    }
};
