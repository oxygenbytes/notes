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
    ListNode* removeNthFromEnd(ListNode* head, int n) {

        if(!head->next && n == 1){
            return nullptr;
        }

        auto fast = head, slow = head;

        while(n--)  if(fast) fast = fast->next;

        if(!fast) return head->next;
        auto keep = slow;
        while(fast){
            fast = fast->next;
            keep = slow;
            slow = slow->next;
        }
        keep->next = slow->next;

        return head;
    }
};
