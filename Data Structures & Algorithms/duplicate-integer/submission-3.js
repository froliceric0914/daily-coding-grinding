class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //for set, we will first get, add
        //then compare the length
        let hashed_nums = new Set(nums)

        return hashed_nums.size < nums.length
    }
}
