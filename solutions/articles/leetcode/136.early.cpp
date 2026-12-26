class Solution {
public:
    int singleNumber(vector<int>& nums) {
       // a ^ a = 0
       // a ^ 0 = a
       int res = 0;
       for(auto x : nums) res ^= x;
       return res;
    }
};
