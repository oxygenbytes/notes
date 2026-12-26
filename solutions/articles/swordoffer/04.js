var findNumberIn2DArray = function (matrix, target) {
    if (!matrix.length || !matrix[0].length) {
        return false;
    }

    for (let x = 0, y = matrix[0].length - 1; x < matrix.length && y >= 0;) {
        if (matrix[x][y] == target) return true;
        else if (matrix[x][y] < target) x++;
        else y--;
    }
    return false;
};
