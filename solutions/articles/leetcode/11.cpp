class Solution {
public:
// 一句话解释就是说矮柱子选取后如果移动高柱子的话面积是一定会减小的
// 因为长度距离在变小的时候，此时高度只能小于或等于矮的柱子。
// 因此只能移动矮的柱子这边才有可能使得高度比矮柱子大
    int maxArea(vector<int>& height) {
        int ans = 0, i = 0, j = height.size() - 1;
        while(i < j){
            // 双指针算法，暴力 ==> 单调性 ==> 优化
            ans = max(ans, min(height[i], height[j]) * (j  - i));
            height[i] < height[j] ? i++ : j--;
        }
        return ans;
    }
};
