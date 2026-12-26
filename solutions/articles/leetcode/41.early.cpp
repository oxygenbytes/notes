class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = nums.size();

        // result must be in [1...n]
        // if(the node k belong to [1..n], then places it at position k - 1
        for(int i = 0;i < n;i++){
            while(nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i])
                swap(nums[i], nums[nums[i] - 1]);
        }

        for(int i = 0;i < n;i++){
            if(nums[i] != i + 1) return i + 1;
        }
        return n + 1;

    }
};
