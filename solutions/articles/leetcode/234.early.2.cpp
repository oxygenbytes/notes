class Solution {
public:
    bool isPalindrome(ListNode* head) {
        if(!head || !head->next) return true;
        auto slow = head, fast = head;

        while(fast->next && fast->next->next){
            slow = slow->next;
            fast = fast->next->next;
        }
        auto last = slow->next , pre = head;

        while(last->next){
            auto temp = last->next;
            last->next = temp->next;
            temp->next = slow->next;
            slow->next = temp;
        }

        while(slow->next){
            slow = slow->next;
            if(pre->val != slow->val) return false;
            pre = pre->next;
        }
        return true;
    }
};
