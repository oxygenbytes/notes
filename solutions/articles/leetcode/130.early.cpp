class Solution {
public:
    int m, n;
    int dx[4] = {-1, 0, 1, 0};
    int dy[4] = {0, 1, 0, -1};
    void solve(vector<vector<char>>& board) {
        if(board.empty() || board[0].empty()) return ;
        m = board.size(); n = board.size();

        for(int i = 0;i < n;i++){
            if(board[i][0] == 'O') dfs(board, i, 0);
            if(board[i][m-1] == 'O') dfs(board, i, m - 1);
        }

        for(int j = 0;j < m;j++){
            if(board[0][j] == 'O') dfs(board, 0, j);
            if(board[n-1][j] == 'O') dfs(board, n-1,j);
        }

        for(int i = 0;i < m;i++){
            for(int j = 0;j < n;j++){
                if(board[i][j] == 'S'){
                    board[i][j] = 'O';
                }else if(board[i][j] == 'O') board[i][j] = 'X';
            }
        }
    }

    void dfs(vector<vector<char>>& board, int x, int y){
        if(x >= 0 && y >= 0 && x < m && y < n){
            if(board[x][y] == 'O'){
                board[x][y] = 'S';
                for(int i = 0;i < 4;i++){
                    dfs(board, x + dx[i], y + dy[i]);
                }
            }
        }
    }
};
