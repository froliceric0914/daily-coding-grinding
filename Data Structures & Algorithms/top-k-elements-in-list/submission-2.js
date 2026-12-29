class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        //make a map for [num freq], sort the map based on the values
        //then conduct k
        let freqNums = new Map()
        for(const num of nums) {
            freqNums.set(num, (freqNums.get(num)??0)+1)
        }
        let sortedFreq = [...freqNums].sort((a,b)=>b[1]-a[1])
        // .slice(0,k).map((e)=>e[0])
        let ans = sortedFreq.slice(0,k).map(e=>e[0])
        // const len = sortedFreq.length
        // for(let i=0;i<Math.min(len,k);i++) {//if k=2, then push [0] & [1]
        //     ans.push(sortedFreq[i][0])
        // }
        return ans

    }
}
