class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        //sort the char in strs, if there is one in map, then push
        let mapStrs = new Map()
        for (const str of strs) {
            const token = str.split("").sort().join("")//
            const tokenArr = mapStrs.get(token)??[]
            mapStrs.set(token,[...tokenArr,str])
        }
        let ans = []
        for (const [token,arr] of mapStrs) {
            ans.push(arr)
        }
        return ans
    }
}
