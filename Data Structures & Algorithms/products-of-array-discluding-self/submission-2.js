class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        let leftS = new Array(nums.length).fill(1)
        let prev = 1
        for (let i = 1;i<nums.length;i++){
            prev*=nums[i-1]
            leftS[i] = prev
        }
        let rightS= new Array(nums.length).fill(1)
        let prev2= 1
        for (let j = nums.length-2; j>=0; j--) {
            prev2 *= nums[j+1]
            rightS[j] = prev2
        }
        let ans = []
        for(let k=0;k<nums.length;k++){
            ans.push(leftS[k]*rightS[k])
        }
        return ans
    }
}
