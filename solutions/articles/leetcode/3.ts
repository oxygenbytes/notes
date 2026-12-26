function lengthOfLongestSubstring(s: string): number {
    let left = 0;
    let right = 0;

    let res = 0;

    const window = new Set<string>();

    while(right < s.length) {
        while (left < right && window.has(s[right])) {
            window.delete(s[left]);
            left++;
        }

        window.add(s[right]);

        res = Math.max(res, right - left + 1);
        right++;
    }

    return res;
};
