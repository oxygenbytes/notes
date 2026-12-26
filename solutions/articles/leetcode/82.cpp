class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {
        if (!head || !head->next) return head;

        auto dummy = new ListNode(-1, head);

        auto prev = dummy;
        auto curr = head;

        while (curr) {
            auto next = curr->next;
            bool dup = false;
            while(next && next->val == curr->val) {
                next = next->next;
                dup = true;
            }
            if (dup) {
                prev->next = next;
                curr = next;
            } else {
                curr = curr->next;
                prev = prev->next;
            }
        }

        return dummy->next;
    }
};
