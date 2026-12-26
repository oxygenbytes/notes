/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    struct cmp{
        bool operator() (ListNode* a, ListNode* b){
            return a->val > b->val;
        }
    };
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        if(lists.size() == 0) return nullptr;
        if(lists.size() == 1) return lists[0];
        priority_queue<ListNode*, vector<ListNode*>, cmp> pq;

        for(int i = 0;i < lists.size();i++){
            auto t = lists[i];
            if(t) pq.push(t);
        }

        ListNode dummy(-1);
        auto ptr = &dummy;

        while(pq.size()){
            auto t = pq.top();
            pq.pop();
            if(t->next) pq.push(t->next);
            ptr->next = t;
            ptr = ptr->next;
        }

        return dummy.next;
    }
};
