class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        if(nums.empty()) return 0;
        int ans = 0;
        unordered_set<int> us(nums.begin(), nums.end());

        for(int i = 0; i < nums.size();i++){
            if(!us.count(nums[i])) continue;
            us.erase(nums[i]);
            int pre = nums[i] - 1, next = nums[i] + 1;
            while(us.count(pre)) us.erase(pre--);
            while(us.count(next)) us.erase(next++);
            ans = max(ans, next - pre - 1);
        }
        return ans;
    }
};
