class Solution {
public:
    void deleteNode(ListNode* node) {
        // 使用node->next取代node
        *(node) = *(node->next);
    }
};
