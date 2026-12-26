class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int freq = 0;
        int ans;
        for (auto num : nums) {
            if (!freq) ans = num, freq++;
            else {
                if (num == ans) freq++;
                else freq--;
            }
        }
        return ans;
    }
};
