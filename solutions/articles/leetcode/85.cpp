class Solution {
public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) return 0;

        int m = matrix.size(), n = matrix[0].size();

        vector<int> heights(n, 0);

        int maxArea = 0;

        for (int i = 0;i < m;i++) {
            for (int j = 0;j < n;j++) {
                heights[j] = (matrix[i][j] == '1') ? heights[j] + 1 : 0;
            }
            maxArea = max(maxArea, largestRectangleArea(heights));
        }

        return maxArea;
    }

    int largestRectangleArea(vector<int>& heights) {
        heights.push_back(-1);
        int ans = INT_MIN;

        stack<int> stk;

        for (int i = 0;i < heights.size();i++) {
            while(!stk.empty() && heights[stk.top()] > heights[i]) {
                auto cur = stk.top();
                stk.pop();

                if (stk.empty()) ans = max(ans, heights[cur] * ((i-1) - (0) + 1));
                else ans = max(ans, heights[cur] * (i-1 - (stk.top() + 1) + 1));
            }
            stk.push(i);
        }
        heights.pop_back();
        return ans;
    }
};
