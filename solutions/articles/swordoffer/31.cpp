class Solution {
public:
    bool validateStackSequences(vector<int>& pushed, vector<int>& popped) {
        int n = pushed.size();
        if(n != popped.size()) return false;

        stack<int> stk;
        int j = 0;
        for(int i = 0;i < pushed.size();i++){ // push and pop
            stk.push(pushed[i]);
            while(!stk.empty() && stk.top() == popped[j]) stk.pop(),j++;
        }
        while(stk.size()){ // continue pop
            if(stk.top() == popped[j]){
                stk.pop();
                j++;
            }else{
                return false;
            }
        }
        return j == popped.size();
    }
};
