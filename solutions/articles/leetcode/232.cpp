class MyQueue {
    stack<int> in;
    stack<int> out;
public:
    MyQueue() {
    }

    void push(int x) {
        in.push(x);
    }

    int pop() {
        int front = peek();
        out.pop();
        return front;
    }

    int peek() {
        if (out.empty()) {
            while(in.size()) {
                int top = in.top();
                in.pop();
                out.push(top);
            }
        }
        return out.top();
    }

    bool empty() {
        return in.empty() && out.empty();
    }
};
