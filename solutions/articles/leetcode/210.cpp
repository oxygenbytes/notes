class Solution {
public:
    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> graph(numCourses);
        vector<int> inDrgee(numCourses);

        for (auto& pre : prerequisites) {
            int a = pre[0], b = pre[1];
            graph[b].push_back(a);
            inDrgee[a]++;
        }

        queue<int> q;
        for (int i = 0;i < inDrgee.size();i++) {
            if (inDrgee[i] == 0) q.push(i);
        }

        vector<int> res;
        while(!q.empty()) {
            auto node = q.front();q.pop();
            res.push_back(node);

            for (auto v : graph[node]) {
                inDrgee[v]--;
                if (inDrgee[v] == 0) {
                    q.push(v);
                }
            }
        }

        if (res.size() != numCourses) {
            return vector<int>{};
        }
        return res;
    }
};
