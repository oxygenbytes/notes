class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        map<int, int> hashmap;

        for (int i = 0; i < nums.size();i++) {
            int less = target - nums[i];
            if (hashmap.find(less) == hashmap.end()) {
                hashmap[nums[i]] = i;
                continue;
            }
            return vector<int>{i, hashmap[less]};
        }
        return vector<int>{};
    }
};
