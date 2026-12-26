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
    ListNode* insertionSortList(ListNode* head) {
        if(!head || !head->next) return head;

        auto dummy = new ListNode(-1); // 遍历n次，每次找到目标节点，并更新cur所在链表
        auto pre = head;


        while(pre){
            auto ptr = pre->next;
            auto cur = dummy;

            while(cur->next && cur->next->val <= pre->val){
                cur = cur->next;
            }
            pre->next = cur->next;
            cur->next = pre;
            pre = ptr;
        }

        return dummy->next;
    }
};
