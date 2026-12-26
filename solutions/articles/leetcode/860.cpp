class Solution {
public:
    bool lemonadeChange(vector<int>& bills) {
        int fives = 0, tens = 0;
        for(auto b : bills){
            if(b == 5) fives++;
            else if(b == 10){
                if(fives) fives--;
                else return false;
                tens++;
            }else{
                int t = 15;
                if(tens){
                    t -= 10;
                    tens--;
                }
                while(t && fives){
                    t -= 5;
                    fives--;
                }
                if(t) return false;
            }
        }
        return true;
    }
};
