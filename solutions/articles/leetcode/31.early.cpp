/*
 * 那么是如何得到的呢，我们通过观察原数组可以发现
 * 如果从末尾往前看，数字逐渐变大，到了2时才减小的，然后再从后往前找第一个比2大的数字，是3
 * 那么我们交换2和3，再把此时3后面的所有数字转置一下即可，步骤如下：

    1　　2　　7　　4　　3　　1

    1　　2　　7　　4　　3　　1

    1　　3　　7　　4　　2　　1

    1　　3　　1　　2　　4　　7
 */
class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int n = nums.size();
        if(n <= 1) return ;

        int i = n - 2;
        int j = n - 1;

        while(i >= 0 && nums[i] >= nums[i+1]) i--;
        if(i >= 0){
            while(nums[j] <= nums[i]) --j;
            swap(nums[i], nums[j]);
        }
        reverse(nums.begin() + i + 1, nums.end());
    }
};
