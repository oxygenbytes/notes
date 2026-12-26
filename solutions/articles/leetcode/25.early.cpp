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
    ListNode* reverseKGroup(ListNode* head, int k) {
        if(!head || !head->next) return head;

        auto ptr = head;
        for(int i = 0;i < k;i++){
            if(!ptr) return head;
            ptr = ptr->next;
        }

        auto cur = head;
        ListNode* pre = nullptr;

        for(int i = 0;i < k;i++){
            auto temp = cur->next;
            cur->next = pre;
            pre = cur;
            cur = temp;
        }

        head->next = reverseKGroup(cur, k);
        return pre;
    }
};
