class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        if (!head || !head->next) return head;

        auto ptr = head;
        for (int i = 0; i < k;i++) {
            if (ptr) ptr = ptr->next;
            else return head;
        }

        auto cur = head;
        ListNode* pre = nullptr;

        for (int i = 0;i < k;i++) {
            auto tmp = cur->next;
            cur->next = pre;
            pre = cur;
            cur = tmp;
        }

        head->next = reverseKGroup(cur, k);
        return pre;
    }
};
