class Solution{
public:
    int removeDuplicates(vector<int>& nums){
        int n = nums.size();

        if (nums.empty()) return 0;
        int k = 1;
        for(int j = 1;j < nums.size();j++){
            // 1* 1 2* 2 3* 3 3 4* 5*
            // 关注这些点的特征，这些点的共同特征就是nums[i] != nums[i-1]
            if(nums[j] != nums[j-1]){
                nums[k++] = nums[j];
            }
        }
        return k;
    }
};
