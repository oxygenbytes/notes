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
class Solution2 {
public:
    bool isPalindrome(ListNode* head) {
        if(!head || !head->next) return true;
        stack<int> stk;
        auto ptr = head;
        while(ptr){
            stk.push(ptr->val);
            ptr = ptr->next;
        }

        while(head){
            if(head->val == stk.top())
                head = head->next, stk.pop();
            else
                return false;
        }
        return true;
    }
};
