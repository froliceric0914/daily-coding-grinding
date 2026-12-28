class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        //we can have a hash, it so for
        //for each index, will save the rest as the value
        // if nums.has([i'], then we can return to the nums.get([i']))
        //return to the [nums.get([i']),[i']]
        //{[sum -nums[i]]:i}
        let hashed = new Map()
        for (let i = 0;i<nums.length; i++) {
            if(hashed.has(nums[i])) {
                return [hashed.get(nums[i]),i]
            } else {
                const rest = target - nums[i]
                hashed.set(rest,i)//[]
            }
        }
        //if doesn;t exist, we will return the a num, but 
    }
}
