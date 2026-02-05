//Identifier rules
//character allowed
let userName123;
let _privateVariable;
let $specialValue;
let total_AMOUNT;
//no space
let user name; //Error
let total cost; // Error
// Valid alternatives
let userName; //Use camelCase
let user_name; //Use underscores
let totalCost; //Use camelCase
//Starting character
let age; //Starts with letter
let _private; //Starts with underscore
let $price; //Starts with dollar sign
// Invalid
let 123name; //Cannot start with digit
let 9lives; //Cannot start with digit
//case sensitive
let userAge = 25;
let userage = 30;
let UserAge = 35;
let USERAGE = 40;
// These are FOUR DIFFERENT variables!
console.log(userAge); // 25
console.log(userage); // 30
console.log(UserAge); // 35
console.log(USERAGE); // 40
//reserved keyword
// Invalid - using reserved words
let let = 10; //Error
let if = 20; //Error
let function = 30; //Error
// Valid alternatives
let letVariable = 10;
let ifCondition = 20;
let functionName = 30;

//Naming convention
//camelCase
let userName = "Alice";
let totalPrice = 99.99;
let isLoggedIn = true;
let calculateTotalCost = function () { };
let getUserInfo = function () { };
//snakecase
let user_name = "Alice";
let total_price = 99.99;
let is_logged_in = true;
let calculate_total = function () { };
// PascalCase
// Classes and Constructors
class UserAccount {
  constructor(name) {
    this.name = name;
  }
}
class ShoppingCart {
  // class code
}
// React Components
function UserProfile() {
  return <div>Profile</div>;
}
//SCREAMING_SNAKE_CASE
const MAX_LOGIN_ATTEMPTS = 3;
const API_KEY = "abc123xyz";
const PI = 3.14159;
const DATABASE_URL = "mongodb://localhost:27017";

// Hungarian Notation (Rarely Used)
let strName = "Alice"; // str = string
let numAge = 25; // num = number
let bIsActive = true; // b = boolean
//Descriptive Names
// Bad - unclear names
let x = 25;
let y = "John";
let z = true;
// Good - descriptive names
let userAge = 25;
let firstName = "John";
let isEmailVerified = true;
// Bad - too short
let fn = "Alice";
let ln = "Smith";
// Good - clear and readable
let firstName = "Alice";
let lastName = "Smith";
// Bad - abbreviations
let usrAddr = "123 Main St";
let empSal = 50000;
// Good - spelled out
let userAddress = "123 Main St";
let employeeSalary = 50000;

//Booleans and Dynamic Typing
let isLoggedIn = true;
let isOver18 = false;
let hasPermission = true;
let isEmailVerified = false;
//Booleans are typically used in conditional statements:
let isStudent = true;
if (isStudent) {
  console.log("Student discount applied!");
} else {
  console.log("Regular price.");
}
//Boolean Expressions
let age = 20;
let isAdult = age >= 18; // true
console.log(isAdult); // true
let score = 75;
let isPassing = score >= 60; // true
let isFailing = score < 60; // false
let temperature = 30;
let isHot = temperature > 25; // true
let isCold = temperature < 10; // false
//boolean cases uses in common
// Toggle states
let isMenuOpen = false;
let isDarkMode = true;
let isPlaying = false;
// User states
let isLoggedIn = true;
let isAdmin = false;
let isVerified = true;
// Feature flags
let isFeatureEnabled = true;
let isBetaUser = false;
// Validation
let isEmailValid = true;
let isPasswordStrong = false;
let isFormComplete = true;

//Dynamic Typing: JavaScript vs TypeScript
// Understanding the difference between dynamically typed and statically typed languages is important.
// JavaScript: Dynamically Typed
// In JavaScript, a variable's type can change during execution. You can assign different types of values to the
// same variable.
let x = 5; // x is a number
console.log(typeof x); // "number"
x = "hello"; // Now x is a string - ALLOWED!
console.log(typeof x); // "string"
x = true; // Now x is a boolean - ALLOWED!
console.log(typeof x); // "boolean"
x = [1, 2, 3]; // Now x is an array - ALLOWED!
console.log(typeof x); // "object"
//practicalcomparision
// JavaScript - Flexible but potentially problematic
let userAge = 25;
userAge = "twenty-five"; // Allowed but probably not intended
userAge = null; // Allowed but might break calculations
function calculateDiscount(age) {
  return age * 0.1; // What if age is a string?
}
// TypeScript - More rigid but safer
let userAge: number = 25;
userAge = "twenty-five"; // ❌ Compile error - caught immediately!
userAge = null; // ❌ Compile error
function calculateDiscount(age: number): number {
  return age * 0.1; // Guaranteed age is a number
}

//Strings in JavaScript
//1. Single Quotes ( '...' )
let firstName = 'Alice';
let greeting = 'Hello, World!';
let message = 'It\'s a beautiful day'; // Escape quote with \
//Double Quotes ( "..." )
let firstName = "Alice";
let greeting = "Hello, World!";
let message = "She said, \"Hello!\""; // Escape quote with \
//Backticks / Template Literals ( `...` )
let firstName = `Alice`;
let greeting = `Hello, World!`;
let message = `It's a "beautiful" day`; // No escaping needed!
//length
let name = "Alice";
console.log(name.length); // 5
//String Indexing
let city = "London";
console.log(city[0]); // "L" - first character
console.log(city[1]); // "o" - second character
console.log(city[2]); // "n" - third character
console.log(city[3]); // "d" - fourth character
console.log(city[4]); // "o" - fifth character
console.log(city[5]); // "n" - sixth (last) character
// Last character using length
let last = word[word.length-- 1];
console.log(last); // "t"
//Example 1: Checking First Character
let email = "alice@example.com";
if (email[0] === '@') {
  console.log("Email cannot start with @");
} else {
  console.log("Email format might be valid");//this willrun 
}
//Example 2: Getting Initials
let firstName = "Alice";
let lastName = "Smith";
let initials = firstName[0] + lastName[0];
console.log(initials); // "AS"
// With dots
let formalInitials = firstName[0] + "." + lastName[0] + ".";
console.log(formalInitials); // "A.S."
//Example 3: Character Validation
let password = "Pass123";
let firstChar = password[0];
let lastChar = password[password.length-- 1];
console.log("First character:", firstChar); // "P"
console.log("Last character:", lastChar); // "3"
if (lastChar >= '0' && lastChar <= '9') {
  console.log("Password ends with a number");
}

//Null vs Undefined
//Variable declared but not initialized:
let score;
console.log(score); // undefined
console.log(typeof score); // "undefined"
//Intentionally setting something as empty
let currentUser = null; // No user logged in
console.log(currentUser); // null
console.log(typeof currentUser); // "object" (this is a JavaScript quirk!)
//checking null and undefined
let value1; // undefined
let value2 = null; // null
// Check for undefined
if (value1 === undefined) {
  console.log("value1 is undefined");
}
// Check for null
if (value2 === null) {
  console.log("value2 is null");
}
// Check for either (common pattern)
if (value1 == null) { // Note: using == (loose equality)
  console.log("value1 is null or undefined");
}
// This works because: undefined == null is true
//Example 1: User Login State
let loggedInUser = null; // No one logged in initially
function login(username) {
  loggedInUser = username;
}
function logout() {
  loggedInUser = null; // Explicitly clear the user
}
login("Alice");
console.log(loggedInUser); // "Alice"
logout();
console.log(loggedInUser); // null
//Example 2: Optional Form Fields
let formData = {
  firstName: "John",
  lastName: "Doe",
  middleName: null, // Optional field - intentionally null
  nickname: undefined // Not provided at all
};
//Example 3: Database Records
let product = {
  id: 101,
  name: "Laptop",
  discount: null, // No discount currently
  rating: undefined // No ratings yet
};

//Output Methods
//console.log()
console.log("Hello, World!");

//Template Literals
let message1 = "Hello, World!";
// Template literal
let message2 = `Hello, World!`;
// Both produce the same output
console.log(message1); // Hello, World!
console.log(message2); // Hello, World!
//Embedding Variables with ${}
let name = "Alice";
let age = 25;
// Old way (concatenation)
let message1 = "My name is " + name + " and I am " + age + " years old.";
// New way (template literal)
let message2 = `My name is ${name} and I am ${age} years old.`;
console.log(message1); // My name is Alice and I am 25 years old.
console.log(message2); // My name is Alice and I am 25 years old
//Example 1: User Greeting
let userName = "Bob";
let hour = 14;
let greeting = `Good ${hour < 12 ? 'morning' : 'afternoon'}, ${userName}!`;
console.log(greeting); // Good afternoon, Bob!
//Example 2: Shopping Cart
let item = "Apples";
let quantity = 5;
let price = 2.5;
let total = quantity * price;
let receipt = `
Item: ${item}
Quantity: ${quantity}
Price per unit: $${price}
Total: $${total}
`;
console.log(receipt);
// Output:
// Item: Apples
// Quantity: 5
// Price per unit: $2.5
// Total: $12.5
//Example 3: HTML Generation
let title = "Welcome";
let content = "Hello, World!";
let html = `
<div class="card">
 <h1>${title}</h1>
 <p>${content}</p>
</div>
`;
console.log(html);

//Comparison Operators
//1. Greater Than ( > )
console.log(10 > 5); // true
console.log(5 > 10); // false
console.log(5 > 5); // false (not greater, just equal)
let age = 20;
console.log(age > 18); // true
//2. Less Than ( < )
console.log(5 < 10); // true
console.log(10 < 5); // false
console.log(5 < 5); // false
let score = 45;
console.log(score < 50); // true
//3. Greater Than or Equal To ( >= )
console.log(10 >= 5); // true (10 is greater)
console.log(5 >= 10); // false
console.log(5 >= 5); // true (equal counts!)
let age = 18;
console.log(age >= 18); // true (can vote)
//4. Less Than or Equal To ( <= )
console.log(5 <= 10); // true
console.log(10 <= 5); // false
console.log(5 <= 5); // true
let temperature = 25;
console.log(temperature <= 30); // true
//5. Not Equal To ( != )
console.log(5 != 4); // true
console.log(5 != 5); // false
console.log(5 != "5"); // false (converts string to number)
let userInput = 10;
console.log(userInput != 0); // true
//6. Loose Equality ( == )
console.log(5 == 5); // true
console.log(5 == "5"); // true (string converted to number)
console.log(1 == true); // true (boolean converted to number)
console.log(0 == false); // true
let x = 10;
let y = "10";
console.log(x == y); // true (type conversion happens)
//Example 1: Age Verification
let age = 17;
if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote yet");
}
// Output: You cannot vote yet
//Example 2: Temperature Check
let temperature = 30;
if (temperature > 25) {
  console.log("It's hot outside");
} else {
  console.log("It's cool outside");
}
// Output: It's hot outside

//Loose Equality ( == )
// Same types - straightforward comparison
console.log(5 == 5); // true
console.log("hi" == "hi"); // true
// Different types - converts before comparing
console.log(5 == "5"); // true (string "5" converted to number 5)
console.log(1 == true); // true (true converted to 1)
console.log(0 == false); // true (false converted to 0)
console.log("" == false); // true (both are "falsy")
//Strict Equality ( === )
// Same type and value - true
console.log(5 === 5); // true
console.log("hi" === "hi"); // true
console.log(true === true); // true
// Different types - always false
console.log(5 === "5"); // false (number vs string)
console.log(1 === true); // false (number vs boolean)
console.log(0 === false); // false (number vs boolean)
console.log("" === false); // false (string vs boolean)
//Loose Inequality ( != )
console.log(5 != 4); // true
console.log(5 != "5"); // false (converts types)
console.log(1 != true); // false (converts types)
//Strict Inequality ( !== )
console.log(5 !== 4); // true
console.log(5 !== "5"); // true (different types)
console.log(1 !== true); // true (different types)

//String Comparison
// Single character comparisons
console.log('a' > 'A'); // true (97 > 65)
console.log('b' < 'c'); // true (98 < 99)
console.log('A' < 'a'); // true (65 < 97)
// String comparison
console.log("apple" < "banana"); // true (a < b)
console.log("cat" > "bat"); // true (c > b)
//Example: Alphabetical Sorting
let names = ["Charlie", "Alice", "Bob"];
// This won't work as expected with uppercase/lowercase mix
let name1 = "alice";
let name2 = "Bob";
console.log(name1 < name2); // false (a > B in ASCII)
// Solution: Convert to same case before comparing
console.log(name1.toLowerCase() < name2.toLowerCase()); // true ✓
console.log(name1.toUpperCase() < name2.toUpperCase()); // true ✓



//quick reference
// Valid Identifiers
let userName; // ✓ camelCase
let user_name; // ✓ snake_case
let $price; // ✓ Starts with $
let _private; // ✓ Starts with _
// Strings
let str1 = "Hello"; // Double quotes
let str2 = 'Hello'; // Single quotes
let str3 = `Hello ${name}`; // Template literal
// String Indexing
let city = "London";
city[0] // "L" (first character)
city[5] // "n" (last character)
// Concatenation
"Hello" + " " + "World" // "Hello World"
  // Template Literals
  `My name is ${name} and I'm ${age} years old.`
// Comparison Operators
10 > 5 // true
5 < 10 // true
5 >= 5 // true
5 <= 5 // true
5 != 4 // true
5 == "5" // true (loose)
5 === "5" // false (strict) ✓ Use this!
// String Comparison
'a' > 'A' // true (lowercase > uppercase)
'apple' < 'banana' // true (a < b)
"10" < "2" // true (string comparison)
// Null vs Undefined
let x; // undefined
let y = null; // null