/**
 * 268. Missing Number

Topics

Given an array nums containing n distinct numbers in the range [0, n] , return
the only number in the range that is missing from the array.

Solved @

Easy

EE Companies

Example 1:

Input: nums = [3,0,1]

Output: 2

Explanation:

n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is
the missing number in the range since it does not appear in nums .

Example 2:

Input: nums = [0,1]

Output: 2

Explanation:

n = 2 since there are 2 numbers, so all numbers are in the range [0,2]. 2 is
the missing number in the range since it does not appear in nums .


Example 3:

Input: nums = [9,6,4,2,3,5,7,0,1]

Output: 8

Explanation:

n = 9 since there are 9 numbers, so all numbers are in the range [0,9] . 8 is
the missing number in the range since it does not appear in nums

Constraints:

. n = nums. length

. 1 <= n <= 10^4(10,000)

. 0 <= nums[i] <= n

. All the numbers of nums are unique.

Follow up: Could you implement a solution using only 0(1) extra space
complexity and 0(n) runtime complexity?


*/

// Approach 1: Brute Force
// Intuition
// What is the simplest way to find a missing number?

// Check every number from 0 to n and search for it inside the array.

// If a number does not exist inside the array, return it.


// Approach 2: Sorting
// Intuition
// If we sort the array, the numbers should appear in increasing order.

// Normally, when there is no missing number before an index, the number and its index should be equal.
// Index:    0  1  2  3  4
// Value:    0  1  2  3  4

// If a number is missing, this pattern breaks.





// Approach 3: Total sum from 0 to n  minus partial sum

function missingNum(nums) {
    let n = nums.length;

    let totalSum = n * (n+1)/2;

    let partialSum = 0;

    for (let i = 0; i < n; i++) {
        partialSum = partialSum + nums[i];
    }

    return totalSum - partialSum;
    
}


console.log(missingNum([3,0,1]));        // 2
console.log(missingNum([0,1]));          // 2
console.log(missingNum([9,6,4,2,3,5,7,0,1])); // 8