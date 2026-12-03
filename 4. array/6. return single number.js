/**
 * 136. Single Number

Given a non-empty array of integers nums , every element appears twice
except for one. Find that single one.

You must implement a solution with a linear runtime complexity and use only
constant extra space.

? Hint

Example 1:

Input: nums = [2,2,1]

Output: 1

Example 2:

Input: nums = [4,1,2,1,2]

Output: 4

Example 3:

Input: nums = [1]

Output: 1
*/

/**
 * 3. All Possible Common Approaches
 *
 * Approach                 Time        Extra Space           Meets Requirements?
 * ---------------------------------------------------------------------------
 * Brute Force              O(n²)       O(1)                  ❌
 * Hash Map                 O(n)        O(n)                  ❌
 * Sorting                  O(n log n)  Depends on sorting    ❌
 * Set                      O(n)        O(n)                  ❌
 * Mathematical Formula     O(n)        O(n)                  ❌
 * Bitwise XOR              O(n)        O(1)                  ✅
 */


// Approach 1 — Brute Force (Nested Loops)
// For every number, check how many times it appears in the entire array.


function singleNumber(nums) {

    for (let index = 0; index < nums.length; index++) {

        let count = 0;

        for (let j = 0; j < nums.length; j++) {

            if (nums[index] === nums[j]) {
                count++
            }
        }

        if (count === 1) {
            return nums[index];
        }



    }

}

console.log(singleNumber([2, 2, 1]));



// Approach 1 —  Hash Map  
// Instead of counting every number repeatedly, why not count each number just once and store its frequency?



function singleNumber2(nums) {

    let hash = {}

    for (let i = 0; i < nums.length; i++) {

        if (!hash[nums[i]]) {
            hash[nums[i]] = 1;
        } else {
            hash[nums[i]]++;
        }
    }
    for (let i = 0; i < nums.length; i++) {
        if (hash[nums[i]] === 1) {
            return nums[i];
        }
    }
}

console.log(singleNumber2([2, 2, 10,10,11111]));


// Bitwise XOR

// XOR: a ^ a = 0 // all the duplicates will be 0
// XOR: a ^ 0 = a // and the single number will return.

function singleNumber3(nums) {
    let xor = 0;

    for (let index = 0; index < nums.length; index++) {
        xor = xor ^ nums[i];
    }
    return xor;
}



