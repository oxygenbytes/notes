class Solution {
public:
    ListNode *detectCycle(ListNode *head) {
        if (!head || !head->next) return nullptr;

        ListNode* fast = head;
        ListNode* slow = head;

        while(fast && fast->next) {
            fast = fast->next->next;
            slow = slow->next;

            if ( fast == slow ) {
                ListNode* ptr1 = head;
                ListNode* ptr2 = slow;

                while (ptr1 != ptr2) {
                    ptr1= ptr1->next;
                    ptr2 = ptr2->next;
                }
                return ptr1;
            }
        }

        return nullptr;
    }
};
