class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        int m = nums1.size();
        int n = nums2.size();

        if (m > n) return findMedianSortedArrays(nums2, nums1);

        const int k = (n + m + 1) / 2;

        int l = 0, r = m;
        while (l < r) {
            const int a = l + (r - l) / 2;
            const int b = k - a;

            if (nums1[a] >= nums2[b-1]) r = a;
            else l = a + 1;
        }

        const int a = l;
        const int b = k - l;

        int maxLeft1 = (a <= 0) ? INT_MIN : nums1[a-1];
        int maxLeft2 = (b <= 0) ? INT_MIN : nums2[b-1];

        int maxLeft = max(maxLeft1, maxLeft2);

        if ((m + n) % 2 == 1) return maxLeft;

        int minRight1 = (a == m) ? INT_MAX : nums1[a];
        int minRight2 = (b == n) ? INT_MAX : nums2[b];

        int minRight = min(minRight1, minRight2);

        return (maxLeft + minRight) / 2.0;
    }
};
