class Solution {
public:
    ListNode* sortList(ListNode* head) {
        if (!head || !head->next) return head;

        ListNode* slow = head;
        ListNode* fast = head;

        while(fast->next && fast->next->next) {
            fast = fast->next->next;
            slow = slow->next;
        }

        auto newHead = slow->next;
        slow->next = nullptr;
        return merge(sortList(head), sortList(newHead));
    }

    ListNode* merge(ListNode* a, ListNode* b) {
        auto dummy = new ListNode(-1);
        auto ptr = dummy;

        while(a && b) {
            if (a->val < b->val) {
                ptr->next = a;
                ptr = a;
                a = a->next;
            } else {
                ptr->next = b;
                ptr = b;
                b = b->next;
            }
        }

        if (a) ptr->next = a;
        if (b) ptr->next = b;

        return dummy->next;
    }
};
