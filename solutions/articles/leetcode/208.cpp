class Node {
public:
    Node* child[26];
    bool isEnd;
    Node() {
        for (int i = 0;i < 26;i++) {
            child[i] = nullptr;
        }
        isEnd = false;
    }
};

class Trie {
public:

    Node* root;

    Trie() {
        root = new Node();
    }

    ~Trie() {
        queue<Node*> q;
        q.push(root);

        while(q.size()) {
            auto front = q.front();
            q.pop();

            for (int i= 0;i < 26;i++) {
                if (front->child[i])
                    q.push(front->child[i]);
            }

            delete(front);
        }
    }

    void insert(string word) {
        Node* p = root;

        for (int i = 0;i < word.size();i++) {
            if (p->child[word[i]- 'a'] == nullptr) p->child[word[i]- 'a'] = new Node();
            p = p->child[word[i] - 'a'];
        }
        p->isEnd = true;
    }

    bool search(string word) {
        Node* p = root;
        for (int i = 0;i < word.size();i++) {
            if (p->child[word[i]- 'a'] == nullptr) return false;
            p = p->child[word[i]- 'a'];
        }
        return p->isEnd;
    }

    bool startsWith(string prefix) {
        Node *p = root;
        for (int i = 0; i < prefix.length(); i++) {
            if (p->child[prefix[i] - 'a'] == nullptr)
                return false;
            p = p->child[prefix[i] - 'a'];
        }
        return true;
    }
};
