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
    ListNode* rotateRight(ListNode* head, int k) {
        if(!head) return nullptr;

        int n = 0;
        for(auto cur = head;cur;cur = cur->next)
            n++;

        k = k % n;
        // cout<<k<<endl;
        // return nullptr;
        auto fast = head, slow = head;

        while( k-- ) fast = fast->next;

        while(fast->next){ // stop at last node
            fast = fast->next;
            slow = slow->next;
        }

        fast->next = head;
        head = slow->next;
        slow->next = nullptr;

        return head;
    }
};
