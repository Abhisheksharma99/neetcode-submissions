class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const seen = new Set();
        
        for (let num of nums) {  // ✅ correct
            if (seen.has(num)) {
                return true;
            }
            seen.add(num);
        }
        
        return false;
    }
}