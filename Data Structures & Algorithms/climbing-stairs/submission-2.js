class Solution {
    /**
     * @param {number} n
     * @param {Map<number, number>} memo
     * @return {number}
     */
    climbStairs(n, memo = new Map()) {
        if (memo.has(n)) {
            return memo.get(n);
        }
        if (n<=2) {
            return n
        }

        const result = this.climbStairs(n-1, memo) + this.climbStairs(n-2, memo);
        memo.set(n, result);
        return result;
    }
}
