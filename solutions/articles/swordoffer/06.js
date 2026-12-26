var reversePrint = function(head) {
    let arr = [];

    let ptr = head;
    while (ptr != null) {
        arr.push(ptr.val);
        ptr = ptr.next;
    }

    return arr.reverse();
};
