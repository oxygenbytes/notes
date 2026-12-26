class Solution {
    vector<vector<bool>> used;
    vector<vector<int>> dir = {
        {-1, 0}, {0,1}, {1, 0}, {0, -1}
    };
    int m, n;
public:
    bool exist(vector<vector<char>>& board, string word) {
        m = board.size();
        n = board[0].size();

        used = vector<vector<bool>>(m, vector<bool>(n));

        for (int i = 0; i < m;i++) {
            for (int j = 0;j < n;j++) {
                if (dfs(board, word, 0, i, j)) return true;
            }
        }

        return false;
    }

    bool dfs(vector<vector<char>>& board, string word, int idx, int x, int y) {

        if (word[idx] != board[x][y]) {
            return false;
        }

        if (idx == word.size()-1) return true;

        used[x][y] = true;
        for (int i = 0;i < 4;i++) {
            int xx = x + dir[i][0];
            int yy = y + dir[i][1];

            if (xx < m && xx >= 0 && yy < n && yy >= 0 && !used[xx][yy]) {
                if(dfs(board, word, idx+1, xx, yy)) {
                    used[x][y] = false;
                    return true;
                }
            }
        }
        used[x][y] = false;
        return false;
    }
};
