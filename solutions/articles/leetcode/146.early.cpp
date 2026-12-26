class LRUCache {
public:
    LRUCache(int capacity) {
        this->capacity = capacity;
    }

    int get(int key) {
        if(mp.find(key) == mp.end()) return -1;
        put(key, mp[key]->second);
        return mp[key]->second;
    }

    void put(int key, int value) {
        if(mp.find(key) != mp.end()){
            recent.erase(mp[key]);
        }else if(capacity == mp.size()){
            mp.erase(recent.back().first);
            recent.pop_back();
        }
        recent.push_front(make_pair(key, value));
        mp[key] = recent.begin();
    }

private:
    int capacity;
    list<pair<int, int>> recent;
    unordered_map<int, list<pair<int,int>>::iterator> mp;
};

/**
 * Your LRUCache object will be instantiated and called as such:
 * LRUCache* obj = new LRUCache(capacity);
 * int param_1 = obj->get(key);
 * obj->put(key,value);
 */
