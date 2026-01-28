// // Task 1: Add Two Numbers
// function addTwoNumbers(a, b) {
//     return a + b; // Adds two numbers and returns the result
// }
// console.log(addTwoNumbers(3, 5)); // Output: 8

// // Task 2: Check Even or Odd
// // function checkEvenOdd(num) {
// //     if(num % 2 === 0) {
// //         return "Even";
// //     } else {
// //         return "Odd";
// //     }
// // }
// // console.log(checkEvenOdd(7)); // Output: "Odd"

// // // Task 3: Celsius to Fahrenheit
// // function celsiusToFahrenheit(celsius) {
// //     return celsius * 1.8 + 32;
// // }
// // console.log(celsiusToFahrenheit(0)); // Output: 32

// // // Task 4: Return Full Name
// // function fullName(firstName, lastName) {
// //     return firstName + " " + lastName;
// // }
// // console.log(fullName("Ali", "Khan")); // Output: "Ali Khan"

// // // Task 5: Square a Number
// // function squareNumber(num) {
// //     return num * num;
// // }
// // console.log(squareNumber(4)); // Output: 16

// // // Task 6: Count Vowels
// // function countVowels(str) {
// //     let count = 0;
// //     let vowels = "aeiouAEIOU";
// //     for(let char of str) {
// //         if(vowels.includes(char)) {
// //             count++;
// //         }
// //     }
// //     return count;
// // }
// // console.log(countVowels("Hello")); // Output: 2

// // // Task 7: Find Maximum of Three Numbers
// // function maxOfThree(a, b, c) {
// //     let max = a;
// //     if(b > max) max = b;
// //     if(c > max) max = c;
// //     return max;
// // }
// // console.log(maxOfThree(3, 9, 5)); // Output: 9

// // // Task 8: Reverse a String
// // function reverseString(str) {
// //     return str.split("").reverse().join("");
// // }
// // console.log(reverseString("abc")); // Output: "cba"

// // // Task 9: Palindrome Check
// // function isPalindrome(str) {
// //     let reversed = str.toLowerCase().split("").reverse().join("");
// //     return str.toLowerCase() === reversed;
// // }
// // console.log(isPalindrome("Madam")); 


// // function factorial(n) {
// //     let result = 1;
// //     for(let i = 1; i <= n; i++) {
// //         result *= i;
// //     }
// //     return result;
// // }
// // console.log(factorial(5)); 


// // function largestInArray(arr) {
// //     let max = arr[0];
// //     for(let num of arr) {
// //         if(num > max) max = num;
// //     }
// //     return max;
// // }
// // console.log(largestInArray([1, 5, 2, 9, 3]));


// // function evenNumbers(arr) {
// //     let evens = [];
// //     for(let num of arr) {
// //         if(num % 2 === 0) evens.push(num);
// //     }
// //     return evens;
// // }
// // console.log(evenNumbers([1, 2, 3, 4])); 


// // function sumArray(arr) {
// //     let sum = 0;
// //     for(let num of arr) {
// //         sum += num;
// //     }
// //     return sum;
// // }
// // console.log(sumArray([1, 2, 3])); // Output: 6


// // function discountPrice(originalPrice, discountPercent) {
// //     let discountAmount = (originalPrice * discountPercent) / 100;
// //     return originalPrice - discountAmount;
// // }
// // console.log(discountPrice(100, 20));


// // function generateOTP() {
// //     return Math.floor(1000 + Math.random() * 9000); 
// // }
// // console.log(generateOTP()); 


// // function countWords(sentence) {
// //     return sentence.trim().split(/\s+/).length; 
// // }
// // console.log(countWords(" Hello world ")); 

// // function gradeCalculator(marks) {
// //     if(marks >= 90) return "A";
// //     else if(marks >= 75) return "B";
// //     else if(marks >= 50) return "C";
// //     else return "Fail";
// // }
// // console.log(gradeCalculator(82)); 


function canVote(age) {
    if(age >= 18) return "Eligible";
    else return "Not Eligible";
}
console.log(canVote(19)); 
