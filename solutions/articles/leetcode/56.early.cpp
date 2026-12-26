class Solution {
public:

    static bool cmp(vector<int>& a ,vector<int>& b){
            return a[0] < b[0];
    }

    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if(intervals.empty()) return {};

        sort(intervals.begin(), intervals.end(), cmp);
        vector<vector<int>> ans;
        ans.push_back(intervals[0]);

        for(int i = 1;i < intervals.size();i++){
            auto cur = intervals[i];
            auto &last = ans.back(); // 这里使用引用

            if(cur[0] <= last[1])
                last[1] = max(last[1], cur[1]), cout<<last[1]<<endl;
            else
                ans.push_back(cur);
        }
        return ans;
    }
};
