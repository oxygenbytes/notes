class LRUCache {
    unordered_map<int, list<pair<int, int>>::iterator> mp;
    list<pair<int, int>> l;
    int capacity;
public:
    LRUCache(int capacity) {
        this->capacity = capacity;
    }

    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) {
            return -1;
        }
        int val = it->second->second;
        l.splice(l.begin(), l, it->second);
        return val;
    }

    void put(int key, int value) {
        if (mp.find(key) != mp.end()) {
            l.erase(mp[key]);
        } else if (mp.size() >= capacity) {
            mp.erase(l.back().first);
            l.pop_back();
        }

        l.push_front(make_pair(key, value));
        mp[key] = l.begin();
    }
};
