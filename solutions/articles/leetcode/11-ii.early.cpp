class Solution {
public:
    int maxArea(vector<int>& height) {
        int ans = 0, i = 0, j = height.size() - 1;
        while(i < j){
            ans = max(ans, min(height[i], height[j]) * (j - i));
            height[i] < height[j] ? i++ : j--;
        }
        return ans;
    }
};
