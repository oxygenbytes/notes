class Solution {
public:
    vector<ListNode*> splitListToParts(ListNode* head, int k) {
        int n = 0;
        ListNode* curr = head;
        while(curr) {
            n++;
            curr = curr->next;
        }

        int base = n / k;
        int extra = n % k;

        vector<ListNode*> result(k, nullptr);

        curr = head;

        for (int i = 0;i < k && curr;i++) {
            result[i] = curr;

            int partSize = base + (i < extra ? 1 : 0);

            for (int j = 1;j < partSize;j++) {
                curr = curr->next;
            }

            ListNode* nxt = curr->next;
            curr->next = nullptr;
            curr = nxt;
        }

        return result;
    }
};
