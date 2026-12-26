class Solution {
public:
    ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {
        ListNode* ptrA = headA;
        ListNode* ptrB = headB;

        while(ptrA != ptrB) {
            if (ptrA) ptrA = ptrA->next;
            else ptrA = headB;

            if (ptrB) ptrB = ptrB->next;
            else ptrB = headA;
        }

        return ptrA;
    }
};
