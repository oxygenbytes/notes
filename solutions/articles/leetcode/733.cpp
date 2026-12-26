class Solution {
public:
    int dx[4] = {-1, 0, 1, 0};
    int dy[4] = {0, 1, 0, -1};

    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int newColor) {
        if(image.empty() || image[0].empty()) return image;
        const int oldColor = image[sr][sc];
        if (oldColor == newColor) return image;
        fillRegion(image, sr, sc, oldColor, newColor);
        return image;
    }

    void fillRegion(vector<vector<int>>& image, int r, int c, int from, int to) {
        image[r][c] = to;
        for (int i = 0; i < 4; ++i) {
            int x = r + dx[i], y = c + dy[i];
            if (x < 0 || x >= image.size() || y < 0 || y >= image[0].size()) continue;
            if (image[x][y] == from) fillRegion(image, x, y, from, to);
        }
    }
};
