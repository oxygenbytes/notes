class Solution {
    struct cmp {
      bool operator() (ListNode* a, ListNode* b) {
          return a->val > b->val;
      }
    };
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        if (lists.size() == 0) return nullptr;

        priority_queue<ListNode*, vector<ListNode*>, cmp> pq;

        for (auto list : lists) {
            if (list) pq.push(list);
        }

        auto dummy = new ListNode(-1);
        auto ptr = dummy;

        while(pq.size()) {
            auto top = pq.top();
            pq.pop();
            ptr->next = top;
            ptr = ptr->next;
            if (top->next) pq.push(top->next);
        }

        return dummy->next;
    }
};
