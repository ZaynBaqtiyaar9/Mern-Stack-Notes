// //JavaScript Hoisting - Detailed Notes
// //Day 16: Understanding Hoisting in JavaScript

// //Part 1: Introduction to Hoisting

// //The Magic of JavaScript
// var x = 7;
// function getName() {
//  console.log("Namaste JavaScript");
// }
// getName(); // Output: "Namaste JavaScript"
// console.log(x); // Output: 7

// //This works as expected. But here's where JavaScript shows its "magic":
// getName(); // Output: "Namaste JavaScript"
// console.log(x); // Output: undefined
// var x = 7;
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //Part 2: Understanding undefined vs not defined
// //undefined - Variable Exists but No Value
// getName();
// console.log(x); // undefined
// var x = 7;
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //not defined - Variable Doesn't Exist
// getName();
// console.log(x); // ReferenceError: x is not defined
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //Part 3: How Functions are Hoisted

// //Logging a Function
// console.log(getName);
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //Even if we move the console.log before the function declaration:
// console.log(getName); // Prints the entire function
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //Part 4: Behind the Scenes - Execution Context
// // The Secret: Memory Creation Phase
// // JavaScript executes code in two phases:
// // 1. Memory Creation Phase (also called Creation Phase)
// // 2. Code Execution Phase

// //Visual Example:
// //Code:
// console.log(x); // undefined
// getName(); // "Namaste JavaScript"
// var x = 7;
// function getName() {
//  console.log("Namaste JavaScript");
// }
// console.log(x); // 7

// //Part 5: Different Ways to Declare Functions
// //Traditional Function Declaration
// getName(); // Works perfectly!
// console.log(getName); // Prints entire function code
// function getName() {
//  console.log("Namaste JavaScript");
// }

// //Arrow Function
// getName(); // TypeError: getName is not a function
// console.log(getName); // undefined
// var getName = () => {
//  console.log("Namaste JavaScript");
// }

// //Function Expression
// getName(); // TypeError: getName is not a function
// console.log(getName); // undefined
// var getName = function(){
//  console.log("Namaste JavaScript");
// }

// //Part 6: Introduction to let and const
// //Example with let :
// console.log(a); // ReferenceError: Cannot access 'a' before initialization
// let a = 10;
// console.log(a); // 10

// //Comparison with var :
// console.log(b); // undefined
// var b = 10;
// console.log(b); // 10

// //Part 7: Memory Allocation - var vs let and const

// //var variables:
// var b = 10;
// console.log(window.b); // 10
// console.log(b); // 10

// //let and const variables:
// let a1 = 10;
// console.log(window.a1); // undefined (not a property of window)
// console.log(a1); // 10

// //Part 8: The Temporal Dead Zone (TDZ)
// //Example:
// // ↓ TDZ for 'a' starts here
// // ↓
// // ↓
// console.log(a); // ReferenceError: Cannot access 'a' before initialization
// // ↓
// // ↓
// let a2 = 10; // ← TDZ for 'a' ends here
// console.log(a2); // 10 - Now accessible

// //Another Example:
// console.log(b); // undefined (var has no TDZ)
// let a3 = 10;
// var b = 100;

// //Part 9: Understanding JavaScript Errors
// //1. ReferenceError

// //Examples:
// console.log(x); // ReferenceError: x is not defined
// // (if x is never declared)

// console.log(a4); // ReferenceError: Cannot access 'a' before initialization
// let a4 = 10;

// //2. SyntaxError

// //Redeclaring let :
// let x = 10;
// let x = 100; // SyntaxError: 'a' has already been declared

// //const without initialization:
// //const c; // SyntaxError: Missing initializer in const declaration


// //3. TypeError

// //Reassigning const :
// const c = 10;
// c = 100; // TypeError: Assignment to constant variable

// //Calling a non-function:
// var getName = undefined;
// getName(); // TypeError: getName is not a function


// //Part 10: Rules for let and const

// //Redeclaration Rules
// //var - Allows Redeclaration:
// var b = 10;
// var b = 100; // Allowed
// console.log(b); // 100

// //let - No Redeclaration:
// // let A = 10;
// // let A = 100; // SyntaxError: 'a' has already been declared


// //const - No Redeclaration:
// // const c = 10;
// // const c = 100; // SyntaxError: 'c' has already been declared


// //Initialization Rules
// //let - Can declare without initializing
// let d; // Valid
// d = 10;
// console.log(d); // 10

// //const - MUST initialize at declaration:
// // const c; // SyntaxError: Missing initializer in const declaration
// // const c = 10; // Correct way


// //Reassignment Rules
// //let - Can be reassigned:
// let a5 = 10;
// a5 = 20; // Allowed
// console.log(a5); // 20


// //const - Cannot be reassigned:
// const c1 = 10;
// c1 = 20; // TypeError: Assignment to constant variable


// //Part 12: Best Practices

// //Example
// // Good practices
// const PI = 3.14159; // Value won't change
// const userName = "John"; // Value won't change
// let counter = 0; // Value will change
// let isLoggedIn = false; // Value will change
// // Avoid (old style)
// var x = 10;

// //Part 13: How to Avoid Temporal Dead Zone

// //Bad Practice:
// // Some code
// // Some code
// console.log(a6); // ReferenceError
// // More code
// let a6 = 10;

// //Good Practice:
// let a7 = 10; // Declare and initialize at the top
// // Now use it anywhere below
// console.log(a7); // 10
// // Rest of your code


// //Even with separate declaration:
// let a8; // Declare at top
// a8 = 10; // Initialize immediately or soon after
// console.log(a8); // 10

// //Part 14: Complete Examples for Practice

// //Example 1: Mixed Hoisting
// console.log(a9); // undefined (var)
// console.log(b); // ReferenceError (let in TDZ)
// var a9 = 10;
// let b = 20;


// //Example 2: Function Declaration Types
// // Traditional function
// greet(); // "Hello!"
// function greet() {
//  console.log("Hello!");
// }
// // Arrow function
// sayHi(); // TypeError: sayHi is not a function
// var sayHi = () => {
//  console.log("Hi!");
// }
// // Function expression
// welcome(); // TypeError: welcome is not a function
// var welcome = function() {
//  console.log("Welcome!");
// }

// //Example 3: Global Object
// var globalVar = "I'm global";
// let blockVar = "I'm not global";
// const constVar = "I'm also not global";
// console.log(window.globalVar); // "I'm global"
// console.log(window.blockVar); // undefined
// console.log(window.constVar); // undefined


// //Example 4: Const with Objects
// const person = {
//  name: "John",
//  age: 30
// };
// // This is allowed (modifying properties)
// person.age = 31;
// person.city = "New York";
// console.log(person); // { name: "John", age: 31, city: "New York" }
// // This is NOT allowed (reassigning the variable)
// person = { name: "Jane" }; // TypeError: Assignment to constant variable