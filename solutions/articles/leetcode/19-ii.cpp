class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        if (!head) return nullptr;

        auto dummy = new ListNode(-1, head);

        ListNode* fast = dummy;

        for (int i = 0; i < n;i++) fast = fast->next;

        ListNode* slow = dummy;

        while(fast->next) {
            fast = fast->next;
            slow = slow->next;
        }

        slow->next = slow->next->next;
        return dummy->next;
    }
};
