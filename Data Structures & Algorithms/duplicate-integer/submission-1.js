class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hashed_nums = {}
        for (let num of nums){
            if (!hashed_nums[num]){
                hashed_nums[num] = 1
            } else {
                return true
            }
        }
        return false
    }
}
