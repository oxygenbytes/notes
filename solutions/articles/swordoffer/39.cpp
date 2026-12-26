class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int res = nums[0];
        int freq = 1;

        for(int i = 1;i < nums.size();i++){
            if(nums[i] == res){
                freq++;
            }else{
                if(freq == 0){
                    res = nums[i];
                    freq = 1;
                }else{
                    freq--;
                }
            }
        }
        return res;
    }
};
