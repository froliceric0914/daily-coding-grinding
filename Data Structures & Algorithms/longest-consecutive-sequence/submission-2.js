class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let ans = 0
        const seen = new Set(nums)
        for(const num of seen) {
            let start = num
            if (seen.has(start-1)) {
                continue
            }
            let end = num
            while (seen.has(end+1)) {
                end +=1
            }
            ans = Math.max(ans, end-num+1)
        }
        return ans
    }
}
