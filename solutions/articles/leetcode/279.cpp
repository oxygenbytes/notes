class Solution {
public:
    /*本质上就是宽搜求最短路径
     * 0->1
     *      -> 1
     *      -> 4
     *      -> 9
     *      -> 16
     *  ->4
     *      -> 1
     *      -> 4
     *      -> 9
     *      -> 16
     *  ->9
     *      -> 1
     *      -> 4
     *      -> 9
     *      -> 16
     *  ->16
     *      -> 1
     *      -> 4
     *      -> 9
     *      -> 16
     */
    int numSquares(int n) {
        queue<int> q;
        vector<int> dist(n+1, INT_MAX);
        q.push(0);
        // 从0到n的最短距离
        dist[0] = 0;
        while(q.size()){
            auto t = q.front();
            q.pop();
            if(t == n) return dist[t];
            for(int i = 1;i * i + t <= n;i++){
                int j = t + i * i;
                if(dist[j] > dist[t] + 1){
                    dist[j] = dist[t] + 1;
                    q.push(j);
                }
            }
        }
        return 0;
    }
};
