class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //for set, we will first get, add
        //then compare the length
        let hashed_nums = new Set()
        for (let num of nums){
           hashed_nums.add(num)
        }
        return hashed_nums.size < nums.length
    }
}
