class Solution {
public:
    int minimumSize(vector<int>& nums, int maxOperations) {
        // 将极小极大化问题转化为二分查找
        // 到了10^9，要么是O(log(m)) 要么是 O(1)
        // 将计算问题转化为判定问题，判定本身的难度要小于计算

        int left = 1, right = *max_element(nums.begin(), nums.end());

        while(left < right){
            int mid = left + right >> 1;
            long long ops = 0;

            for(auto x : nums){
                ops += (x - 1) / mid;
            }
            // mid是数目， ops是操作
            if(ops <= maxOperations) right = mid;  // ops满足条件，继续探索mid下界
            else left = mid + 1; // ops不满足
        }

        return left;
    }
};
