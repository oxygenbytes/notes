class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        auto dummy = new ListNode(-1);

        auto ptr1 = l1, ptr2 = l2;
        auto curr = dummy;
        int carry = 0;

        while(ptr1 || ptr2 || carry) {
            int x = ptr1 ? ptr1->val : 0;
            int y = ptr2 ? ptr2->val : 0;

            int sum = x + y + carry;
            carry = sum / 10;

            curr->next = new ListNode(sum % 10);
            curr = curr->next;

            ptr1 = ptr1 ? ptr1->next : nullptr;
            ptr2 = ptr2 ? ptr2->next : nullptr;
        }

        if (carry) curr->next = new ListNode(carry);

        return dummy->next;
    }
};
