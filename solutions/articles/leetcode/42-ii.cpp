class Solution {
public:
    int trap(vector<int> &height) {
        int n = height.size();

        if (n <= 2) return 0;

        stack<int> stk;

        int res = 0;

        for (int i = 0;i <n;i++) {

            while(!stk.empty() && height[stk.top()] < height[i]) {
                int bottom = stk.top(); stk.pop();
                if (stk.empty()) break;

                int left = stk.top();
                int right = i;
                int h = min(height[left], height[right]) - height[bottom];
                int w = right - left - 1;
                res += h * w;
            }
            stk.push(i);
        }

        return res;
    }
};
