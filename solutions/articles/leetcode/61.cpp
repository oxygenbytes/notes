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

        int n = 1;
        auto ptr = head;
        while(ptr->next){
            ptr = ptr->next;
            n++;
        }
        ptr->next = head;

        int m = n - k % n;
        for(int i = 0;i < m;i++){
            ptr = ptr->next;
        }
        auto ans = ptr->next;
        ptr->next = nullptr;
        return ans;
    }
};
