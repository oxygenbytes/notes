class Solution {
public:

    int rand10() {

        while(true) {
            int t = (rand7() - 1) * 7 + rand7();
            if (t <= 40) {
                return t % 10 + 1;
            }
        }

    }
};
