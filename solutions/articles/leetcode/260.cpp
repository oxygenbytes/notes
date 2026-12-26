class Solution {
public:
    vector<int> singleNumber(vector<int>& nums) {
        int s = 0;
        // if target is a && b
        for(auto x : nums) s ^= x;
        // now s = a ^ b;
        int k = 0;
        while(!(s >> k & 1)) k++;
        // mark the pos where bit == 1
        // divide by the bit=1
        int s2 = 0;
        for(auto x : nums) if(x >> k & 1) s2 ^= x;
        return {s2, s2 ^ s};
    }
};
