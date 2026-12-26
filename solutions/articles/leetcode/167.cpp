class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        // i i' j' j  暴力 ==> 单调 ==> 双指针
        for(int i = 0, j= numbers.size() - 1;i < numbers.size();i++){
            while(j - 1 > i && numbers[i] + numbers[j] > target) j--;
            if(numbers[i] + numbers[j] == target) return {i + 1, j + 1};
        }
        return {-1, -1};
    }
};
