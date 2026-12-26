class Solution {
public:
    bool canJump(vector<int>& nums) {
        int dist = 0; // 目前可以跳到的最远值
        for(int i = 0;i < nums.size() && i <= dist;i++){
            dist = max(dist, nums[i] + i); // 遍历中不断更新dist
        }
        return dist >= nums.size() - 1;
    }
};
