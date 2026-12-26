let findRepeatNumber = function (nums) {
    for (let i = 0;i < nums.length;i++) {
        while (i != nums[i]) {
            if (nums[i] == nums[nums[i]]) {
                return nums[i];
            }
            swap(nums, i, nums[i]);
        }
    }
    return -1;
};

const swap = (nums, i, j) => {
    [nums[i], nums[j]] = [nums[j], nums[i]]
}
