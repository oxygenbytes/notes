class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int ans = INT_MIN;
        int n = heights.size();
        heights.push_back(-1);

        stack<int> stk;
        for(int i = 0;i <= n;i++){
            while(!stk.empty()  && heights[i] < heights[stk.top()]){
                int cur = stk.top();
                stk.pop();

                if(stk.empty())
                    ans = max(ans, heights[cur] * i);
                else
                    ans = max(ans, heights[cur] * (i - stk.top() - 1));
            }
            stk.push(i);
        }
        return ans;
    }
};
