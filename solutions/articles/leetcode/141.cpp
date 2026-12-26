/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution2 {
public:
    bool hasCycle(ListNode *head) {
        unordered_set<ListNode*> us;

        while(head){
            if(us.count(head)) return true;
            us.insert(head);
            head = head->next;
        }
        return false;
    }
};
