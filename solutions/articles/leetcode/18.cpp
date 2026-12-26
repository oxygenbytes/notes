class Solution {
public:
    vector<vector<int>> ans;
    vector<vector<int>> fourSum(vector<int>& nums, int target) {

        sort(nums.begin(), nums.end());
        int n = nums.size();
        if(n < 4) return ans;
        // for(auto x : nums) cout<<x<<" ";
        for(int i = 0;i <= n - 3;i++){
            if(i >= 1 && nums[i] == nums[i-1]) continue;

            for(int j = i + 1;j <= n - 2;j++){
                if(j > i + 1 && nums[j] == nums[j-1]) continue;

                int l = j + 1;
                int r = n - 1;
                long long cur_sum = 1LL * nums[i] + nums[j];
                while(l < r){
                    // cout<<i<<" "<<j<<" "<<l<<" "<<r<<endl;
                    long long sum = cur_sum + nums[l] + nums[r];
                    if(sum < target)
                        l++;
                    else if(sum > target)
                        r--;
                    else{
                        ans.push_back({nums[i], nums[j], nums[l], nums[r]});
                        while( (l + 1) < n && nums[l] == nums[l+1]) l++;
                        l++;
                        while( (r - 1) >= 0 && nums[r] == nums[r-1]) r--;
                        r--;
                    }
                }
            }
        }
        return ans;
    }
};
