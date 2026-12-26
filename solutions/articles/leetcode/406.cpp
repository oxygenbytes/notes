class Solution {
public:
    vector<vector<int>> reconstructQueue(vector<vector<int>>& people) {
        int m = people.size();

        sort(people.begin(), people.end(), [](const vector<int>&a, const vector<int>& b){
            if (a[0] != b[0]) return a[0] > b[0];

            return a[1] < b[1];
        });

        vector<vector<int>> result;

        for (int i = 0; i < m;i++) {
            result.insert(result.begin() + people[i][1], people[i]);
        }
        return result;
    }
};
