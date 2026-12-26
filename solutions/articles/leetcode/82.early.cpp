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
    ListNode* deleteDuplicates(ListNode* head) {
        if(!head ||!head->next) return head;

        ListNode dummy(-1);
        dummy.next = head;

        auto ptr = &dummy;

        // ptr mark end of target list
        // cur mark current node
        while(ptr->next){
            auto cur = ptr->next;
            while(cur->next && cur->next->val == cur->val){ // a-->a-->a-->b
                    cur = cur->next;
            }
            if(cur != ptr->next) ptr->next = cur->next; // a->b->c->d
            else ptr = ptr->next;
        }
        return dummy.next;
    }
};
