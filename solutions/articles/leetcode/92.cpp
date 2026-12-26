class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) {
        if(!head ||!head->next) return head;

        auto dummy = new ListNode(-1, head);

        auto ptr = dummy;

        for (int i = 1;i < left;i++ ) {
            ptr = ptr->next;
        }

        ListNode* prev = ptr;
        ListNode* curr = ptr->next;
        for (int i = 0;i < right - left;i++) {
            auto tmp = curr->next;
            curr->next = tmp->next;
            tmp->next = prev->next;
            prev->next = tmp;
        }

        return dummy->next;
    }
};
