class Solution {
public:
    int trap(vector<int>& height) {
        if(height.empty()) return 0;
        int n = height.size();
        int left = 0, right = n - 1;
        int ans = 0;

        int l_max = height[0]; // height[0,,left] 最高柱子
        int r_max = height[n-1]; // height[right,end] 最高柱子

        while(left <= right){
            l_max = max(l_max, height[left]);
            r_max = max(r_max, height[right]);

            if(l_max < r_max){ // 此时[right,end]的高度不是短板，不影响left处水的高度
                ans += l_max - height[left];
                left++;
            }else{
                ans += r_max - height[right];
                right--;
            }
        }
        return ans;
    }
};
