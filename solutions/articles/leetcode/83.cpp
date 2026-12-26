class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {
        if (!head || !head->next) return head;

        auto unique = head;
        auto ptr = head->next;

        while(ptr) {
            while (ptr && ptr->val == unique->val) {
                ptr = ptr->next;
            }
            unique->next = ptr;
            unique = ptr;
            if (ptr) ptr = ptr->next;
        }

        return head;
    }
};
