class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        vector<int> cnt(26, 0);

        for (char t : tasks)
            cnt[t - 'A']++;

        priority_queue<int> q;
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0)
                q.push(cnt[i]);

        int ans = 0;

        while (1) {
            vector<int> tmp;
            for (int i = 1; i <= n + 1; i++)
                if (!q.empty()) {
                    tmp.push_back(q.top() - 1);
                    q.pop();
                }

            for (int t : tmp)
                if (t > 0)
                    q.push(t);

            if (q.empty()) {
                ans += tmp.size();
                break;
            } else {
                ans += n + 1;
            }
        }

        return ans;
    }
};
