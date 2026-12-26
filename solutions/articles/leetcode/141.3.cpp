class Solution3 {
public:
    bool hasCycle(ListNode *head) {
        if(!head) return false;
        auto fast = head, slow = head;
        while(fast){
            if(fast->next) fast = fast->next->next, slow = slow->next;
            else return false;
            if(fast == slow) return true;
        }
        return false;
    }
};
