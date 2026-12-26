class Solution2 {
public:
    ListNode* sortList(ListNode* head) {
        if(!head || !head->next) return head;

        auto slow = head, fast = head;

        while(fast->next && fast->next->next){
            slow = slow->next;
            fast = fast->next->next;
        }
        auto newHead = slow->next;
        slow->next = nullptr;
        return merge(sortList(head), sortList(newHead));
    }

    ListNode* merge(ListNode* a, ListNode* b){
        auto dummy = new ListNode(-1);
        auto cur = dummy;

        while(a && b){
            if(a->val < b->val){
                cur->next = a;
                a = a->next;
            }else{
                cur->next = b;
                b = b->next;
            }
            cur = cur->next;
        }
        if(a) cur->next = a;
        if(b) cur->next = b;
        return dummy->next;
    }
};
