class Solution {
public:
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        if (l1 == nullptr || l2 == nullptr) return l1 == nullptr ? l2 : l1;

        auto head = new ListNode(-1);
        auto run = head;

        while(l1 && l2) {
            if (l1->val > l2->val) {
                run->next = l2;
                l2 = l2->next;
            } else {
                run->next = l1;
                l1 = l1->next;
            }
            run = run->next;
        }

        if(l1) run->next = l1;
        if(l2) run->next = l2;

        return head->next;

    }
};
