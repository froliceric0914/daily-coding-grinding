class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        
        
        return JSON.stringify(strs)
    }
    decode(str) {
    
        return JSON.parse(str)
    }
}
