/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    // 与141相比，这个题目是找到入环点，难度更大一点
    ListNode *detectCycle(ListNode *head) {
        auto slow = head, fast = head;

        while(fast){
            fast = fast->next;
            slow = slow->next;
            if(fast) fast = fast->next;
            else break;


            if(fast == slow){
                slow = head;
                while(slow != fast){
                    fast = fast->next;
                    slow = slow->next;
                }
                return fast;
            }
        }
        return nullptr;
    }
};
