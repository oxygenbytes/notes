class Solution {
public:
    vector<int> asteroidCollision(vector<int>& asteroids) {
        if(asteroids.empty()) return {};
        vector<int> ans;
        stack<int> stk;
        for(auto aster : asteroids){
            if(aster < 0){
                while(!stk.empty() && stk.top() < -aster)
                    stk.pop();
                if(stk.empty())
                    ans.push_back(aster);
                else{
                    if(stk.top() == -aster){
                        stk.pop();
                    }
                }
            }else{
                stk.push(aster);
            }
        }

        vector<int> temp;
        while(!stk.empty()){
            temp.push_back(stk.top());
            stk.pop();
        }

        for(auto it = temp.rbegin(); it != temp.rend(); it++){
            ans.push_back(*it);
        }
        return ans;
    }
};
