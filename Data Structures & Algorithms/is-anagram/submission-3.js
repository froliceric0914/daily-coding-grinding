class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    counter = (nums) =>{
        let map = new Map()
        for(const num of nums) {
            map.set(num,(map.get(num)??0) + 1)
        }
        return map
    }
    isAnagram(s, t) {
        let hashS = this.counter(s.split('')) //{key=>value}
        let hashT = this.counter(t.split(''))

        if (hashT.size !== hashS.size){
            return false
        } 
        for (const [key, value] of hashS){
            if (value !== hashT.get(key)) {
                return false
            }
        }
        
        return true
    }
}
