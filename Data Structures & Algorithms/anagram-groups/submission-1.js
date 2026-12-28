class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    tokenfy(str) {
        let strMap = new Map()
        for (const char of str) {
            strMap.set(char, (strMap.get(char)??0) +1)
        }
        const entries = [...strMap]
        entries.sort((a,b)=>a[0].localeCompare(b[0]))
        const parts = entries.map((char,freq)=>`${char}${freq}`)
        const token = parts.join("|")
        return token
    }
    groupAnagrams(strs) {
        //identify is there are anag: key and value
        //map(), save as [freq,char], sort the freq
        //then group
        let strKeys = new Map()
        for(const str of strs) {
            const token = this.tokenfy(str)
            let tokenArr = strKeys.get(token)??[] 
            strKeys.set(token, [...tokenArr,str])
        }
        let ans =[]
        for (const [token,arr] of strKeys) {
            ans.push(arr)
        }
        return ans
    }
}
