class Solution {
public:
    ListNode* swapPairs(ListNode* head) {

        ListNode* dummy = new ListNode(-1, head);
        ListNode* prev = dummy;

        while(prev->next && prev->next->next) {
            ListNode* cur = prev->next;
            ListNode* nxt = prev->next->next;

            cur->next = nxt->next;
            nxt->next = cur;
            prev->next = nxt;

            prev = cur;
        }

        return dummy->next;
    }
};
