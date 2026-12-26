class Solution2{
public:
    vector<int> asteroidCollision(vector<int>& asteroids) {
        vector<int> ans;

        for(auto x : asteroids){
            if(x > 0) ans.push_back(x);
            else{
                while(ans.size() && ans.back() > 0 && ans.back() < -x) ans.pop_back();
                if(ans.size() && ans.back() < 0) ans.push_back(x);
                else if(ans.empty() || ans.back() < 0) ans.push_back(x);
            }
        }
        return ans;
    }
};
