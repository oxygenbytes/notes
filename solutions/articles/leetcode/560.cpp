class Solution
{
public:
    int subarraySum(vector<int> &nums, int k)
    {
        unordered_map<int, int> um;

        um[0] = 1;

        int sum = 0, res = 0;
        for (auto num : nums)
        {
            sum += num;

            if (um.find(sum - k) != um.end())
            {
                res += um[sum - k];
            }

            um[sum]++;
        }
        return res;
    }
};
