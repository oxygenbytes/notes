/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) {
        if(left == right) return head;

        ListNode dummy(-1);
        auto ptr = &dummy;
        ptr->next = head;

        auto a = ptr, c = ptr;
        for(int i = 0;i < left - 1;i++) a = a->next;
        for(int i = 0;i < right;i++) c = c->next;

        auto b = a->next, d = c->next;
        // result a->b .... c->d

        // reverse list from b ... c
        for(auto p = b, q = b->next; q != d;){
            auto temp = q->next;
            q->next = p;
            p = q, q = temp;
        }

        b->next = d;
        a->next = c;
        return dummy.next;
    }
};
