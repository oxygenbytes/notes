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
    ListNode* sortList(ListNode* head) {
        int n = 0;
        for(auto p = head; p;p = p->next) n++;

        auto dummy = new ListNode(-1);
        dummy->next = head;

        for(int i = 1;i < n;i *= 2){
            auto cur = dummy;
            for(int j = 0;i + j < n;j += i * 2){
                auto first = cur->next;
                auto second = first;
                for(int k = 0;k < i;k++) second = second->next;

                int f = 0, s = 0;
                while(f < i && s < i && second){
                    if(first->val <= second->val){
                        cur->next = first;
                        cur = first;
                        first = first->next;
                        f++;
                    }else{
                        cur->next = second;
                        cur = second;
                        second = second->next;
                        s++;
                    }
                }
                while(f < i){
                    cur->next = first;
                    cur = first;
                    first = first->next;
                    f++;
                }
                while(s < i && second){
                    cur->next = second;
                    cur = second;
                    second = second->next;
                    s++;
                }
                cur->next = second; // after reverse second is the head
            }
        }
        return dummy->next;
    }
};
