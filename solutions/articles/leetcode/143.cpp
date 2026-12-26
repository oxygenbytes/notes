class Solution {
public:
    void reorderList(ListNode* head) {
        if (!head || !head->next) return ;

        ListNode* slow = head;
        ListNode* fast = head;
        while(fast && fast->next) {
            fast = fast->next->next;
            slow = slow->next;
        }
        ListNode* mid = slow->next;
        slow->next = nullptr;

        ListNode* prev = nullptr;
        ListNode* curr = mid;
        while (curr) {
            ListNode* tmp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = tmp;
        }

        ListNode* a = head;
        ListNode* b = prev;
        while (a && b) {
            ListNode* tmp_a = a->next;
            a->next = b, a = tmp_a;
            ListNode* tmp_b = b->next;
            b->next = tmp_a, b = tmp_b;
        }
    }
};
