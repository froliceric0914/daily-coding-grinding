class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        //sort the char in strs, if there is one in map, then push
        let mapStrs = new Map()
        for (const str of strs) {
            const token = str.split("").sort().join("")
            if(mapStrs.has(token)) {
                mapStrs.get(token).push(str)
            } else {
                mapStrs.set(token,[str])
            }
           
        }
    
        return [...mapStrs.values()]
    }
}
