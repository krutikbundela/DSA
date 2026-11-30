/**
 * 7. Reverse Integer

Topics

Given a signed 32-bit integer x, return x with its digits reversed. If reversing x
causes the value to go outside the signed 32-bit integer range [-231, 231 - 1],
then return 0.

Assume the environment does not allow you to store 64-bit integers (signed or
unsigned).

Example 1:

Input: x = 123
Output: 321

Example 2:

Input: x = -123
Output: -321

Example 3:

Input: x = 120
Output: 21
 * 
 * 
 */

function ReverseInt(num) {
    const original = num;

    let posInt = Math.abs(num);

    let rev = 0;

    const INT_MIN = -(2 ** 31);
    const INT_MAX = 2 ** 31 - 1;

    while (posInt > 0) {
        let lastDigit = posInt % 10;

        rev = rev * 10 + lastDigit;

        posInt = Math.trunc(posInt / 10);
    }

    if (original < 0) {
        rev = -rev;

    }

    if (rev < INT_MIN || rev > INT_MAX) { return 0; };


    return rev;

}


console.log(ReverseInt(-1234));       // -4321
console.log(ReverseInt(1234));        // 4321
console.log(ReverseInt(1534236469));  // 0
console.log(ReverseInt(-1534236469)); // 0





// 5. Why Math.trunc() Instead of Math.floor()?
// This is a very important JavaScript concept for this question.
// For positive numbers
// Math.floor(12.3); // 12
// Math.trunc(12.3); // 12

// Both produce the same result.
// For negative numbers
// Math.floor(-12.3); // -13
// Math.trunc(-12.3); // -12

// Input	Math.floor()	Math.trunc()
// 12.3	12	12
// 12.9	12	12
// -12.3	-13	-12
// -12.9	-13	-12
// -0.1	-1	-0


// - Math.floor() rounds toward negative infinity.
// - Math.trunc() simply removes the decimal portion.
// If we use Math.floor() with negative numbers, our while loop may never terminate.
// Math.floor(-1 / 10); // -1

// Math.floor(-1 / 10); // -1 again

// But with Math.trunc():
// Math.trunc(-1 / 10); // -0

// The loop terminates because JavaScript treats -0 and 0 as equal when using ===.

// Remember: When performing digit manipulation on both positive and negative integers, use Math.trunc().