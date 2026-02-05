// Day 15: How JavaScript Executes Code - Detailed Notes

//What is an Execution Context?
//The Two Phases of Code Execution
//Phase 1: Memory Creation Phase (The Setup)
// var n = 2;
// function square(num) {
//  var ans = num * num;
//  return ans;
// }
// var square2 = square(n);
// var square4 = square(4);

// Phase 2: Code Execution Phase (The Action)
// Now JavaScript runs through the code again, this time actually executing it line by line and updating the values:
// Line 1: var n = 2;
// The value of n in memory changes from undefined to 2
// Line 2-5: Function definition
// Already stored in Phase 1, so nothing happens here
// Line 6: var square2 = square(n);
// This is where it gets interesting! When a function is invoked (called), JavaScript creates a brand new
// Execution Context just for that function call
// javascript
// var n = 2;
// function square(num) {
//  var ans = num * num;
//  return ans;
// }
// var square2 = square(n);
// var square4 = square(4);
// This new Execution Context is like a mini-box created inside the Global Execution Context. This mini-box also
// goes through the same two phases:
// Phase 1 for square(n) function:
// num → undefined
// ans → undefined
// Phase 2 for square(n) function:
// num gets the value 2 (passed as argument)
// ans is calculated: 2 * 2 = 4
// return ans sends 4 back to the Global Context
// The function execution context is deleted/destroyed
// Back in Global Context:
// square2 now gets the value 4
// Line 7: var square4 = square(4);
// The same process repeats: new execution context is created
// num → 4
// ans → 16
// Returns 16 to Global Context
// Function execution context is destroyed
// square4 gets the value 16


//Call Stack Walkthrough with Example
// var n = 2;
// function square(num) {
//  var ans = num * num;
//  return ans;
// }
// var square2 = square(n);
// var square4 = square(4);


//Step 1: Program Starts
// The Global Execution Context is pushed onto the stack.
// Step 2: Line 6 - square(n) is called
// A new execution context (E1) for square(n) is pushed on top.
// Step 3: square(n) completes and returns 4
// E1 is popped off the stack. Control returns to Global Context.
// Step 4: Line 7 - square(4) is called
// A new execution context (E2) for square(4) is pushed on top.
// Step 5: square(4) completes and returns 16
// E2 is popped off the stack.
// Step 6: Program ends
// Finally, the Global Execution Context is popped off, and the stack becomes empty