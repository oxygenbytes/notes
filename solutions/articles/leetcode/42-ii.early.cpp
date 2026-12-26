// [ref]:https://www.acwing.com/solution/content/121/
class Solution {
public:
    int trap(vector<int>& height) {
        int n = height.size();
        int ans = 0;

        stack<int> stk;
        for(int i = 0;i < n;i++){
            // 单减栈
            while(!stk.empty() && height[stk.top()] <= height[i]){
                int top = stk.top();
                stk.pop();
                if(stk.empty()) break;
                ans += (i - stk.top() - 1)
                       * (min(height[stk.top()], height[i]) - height[top]);
            }
            stk.push(i);
        }
        return ans;
    }
};
