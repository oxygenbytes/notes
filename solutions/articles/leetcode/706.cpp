class MyHashMap {
private:
    static const int N = 1007;
    vector<list<pair<int, int>>> h;

public:
    MyHashMap() : h(N) { }

    list<pair<int, int>>::iterator find(int key) {
        int t = key % N;
        for (auto it = h[t].begin(); it != h[t].end(); it++) {
            if (it->first == key) {
                return it;
            }
        }
        return h[t].end();
    }

    void put(int key, int value) {
        auto it = find(key);
        int t = key % N;
        if (it == h[t].end()) h[t].emplace_back(key, value);
        else it->second = value;
    }

    int get(int key) {
        auto it = find(key);
        int t = key % N;
        if (it == h[t].end()) return -1;
        else return it->second;
    }

    void remove(int key) {
        auto it = find(key);
        int t = key % N;
        if (it == h[t].end()) return ;
        else h[t].erase(it);
    }
};
