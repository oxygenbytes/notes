class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        heights.push_back(-1);

        stack<int> stk;

        int ans = INT_MIN;

        for (int i = 0; i < heights.size();i++) {
            while(!stk.empty() && heights[stk.top()] > heights[i]) {
                int cur = stk.top();
                stk.pop();

                if (stk.empty()) ans = max(ans, heights[cur] * i);

                else ans = max(ans, heights[cur] * (i - stk.top() - 1));
            }
            stk.push(i);
        }

        heights.pop_back();
        return ans;
    }
};
