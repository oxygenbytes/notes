class Solution {
    void quickSort(vector<int>& nums, int left, int right) {
        if (left >= right) return ;

        int pivotIdx = left + rand() % (right - left + 1);
        int pivot = nums[pivotIdx];
        swap(nums[left], nums[pivotIdx]);
        int i = left, j = right;

        while (i < j) {

            while(i < j && nums[j] >= pivot) j--;
            while(i < j && nums[i] <= pivot) i++;

            if (i < j) swap(nums[i], nums[j]);
        }

        swap(nums[i], nums[left]);

        quickSort(nums, left, i-1);
        quickSort(nums, i+1, right);
    }
public:
    vector<int> sortArray(vector<int>& nums) {
        quickSort(nums, 0, nums.size() - 1);
        return nums;
    }
};
