class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        
        let res="";
        for(let i =0; i <strs.length;i++){
            res += `${strs[i].length}-${strs[i]}`//6-hello# 
        }
        return res
    }
    decode(str) {
        let ans=[];
        let i = 0;
        while(i<str.length){
            const indexOfSign = str.indexOf("-",i)//1
            const lengthOfText = Number(str.slice(i,indexOfSign))//0
            const text = str.slice(indexOfSign+1,indexOfSign+1+lengthOfText)
            ans.push(text)
            i= indexOfSign+1+lengthOfText//6
        }
        return ans
    }
}
