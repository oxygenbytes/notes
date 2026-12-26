class Solution {
public:
    ListNode* removeElements(ListNode* head, int val) {
        auto dummy = new ListNode(-1);
        dummy->next = head;

        auto ptr = dummy;

        while (ptr->next) {
            if (ptr->next->val == val) {
                ListNode *temp = ptr->next;
                ptr->next = ptr->next->next;
                delete(temp);
            } else {
                ptr = ptr->next;
            }
        }

        head = dummy->next;
        delete(dummy);
        return head;
    }
};
