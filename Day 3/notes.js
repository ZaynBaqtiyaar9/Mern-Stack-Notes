//->side heading
///->sub-side heading
////problem

//Control Flow
///if Statement
////Driver's License check
let driverAge = 20;
if (driverAge >= 18) {
  console.log("eligible foe a license.");
}
////Temperature Check
let temperature = 35;
if (temperature > 30) {
  console.log("It's hot outside!");
}
////Password Validation
let password = "secure123";
if (password.length >= 8) {
  console.log("Strong Password");
}
///else if Statement
////Grading System
let score = 75;
if (score >= 90) {
  console.log("Grade:A+");
} else if (score >= 75) {
  console.log("Grade:A");
} else if (score >= 60) {
  console.log("Grade:B");
} else if (score >= 33) {
  console.log("Grade:c");
}
////Traffic speed Check
let speed = 85;
if (speed > 100) {
  console.log("Severe speeding-Heavy fine");
} else if (speed > 60) {
  console.log("Speeding-Warning");
} else if (speed > 60) {
  console.log("Normal speed");
}
////Age Category
let age = 35;
if (age >= 60) {
  console.log("Senior citizen");
} else if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teenage");
}
///Important note
let nu = 50;
if (nu > 10) {
  console.log("Greater than 10");//this execute
} else if (nu > 30) {
  console.log("Greater than 30");//this is skipped
} else if (nu > 40) {
  console.log("Greater than 30");// this is also skipped
}
///else Statemnet
////Voting Eligibility
let age1 = 16;
if (age1 >= 18) {
  console.log("You can vote");
} else {
  console.log("you cannot vote yet");
}
////Even Or Odd
let number = 7;
if (number % 2 == 0) {
  console.log("Even Number");
} else {
  console.log("Odd Number");
}
////Complete Chain
let temperature1 = 15;
if (temperature1 >= 30) {
  console.log("Hot");
} else if (temperature1 >= 20) {
  console.log("Warm");
} else if (temperature1 >= 10) {
  console.log("Cool");
} else {
  console.log("Cold");
}
////Login System
let username = "admin";
let password1 = "1234";
if (username === "admin" && password === "1234") {
  console.log("Login Successfully");
} else {
  console.log("Invalid credentials");
}
///Nested Conditions
////Exam Result
let marks = 85;
if (marks >= 33) {
  if (marks >= 80) {
    console.log("Outstanding");
  } else {
    console.log("Pass");
  }
} else {
  console.log("Better luck next time!");
}
////Age And Ticket pricing
let age2 = 25;
let isStudent = true;
if (age2 < 18) {
  console.log("Child ticket:$5");
} else {
  if (isStudent) {
    console.log("Student ticket:$8");
  } else {
    console.log("Adult Ticket:$12");
  }
}
////Number Classification
let number2 = 15;
if (number2 > 0) {
  if (number2 % 2 === 0) {
    console.log("Pasitive even number");
  } else {
    console.log("Positive odd number");
  }
} else if (number2 < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}

//Logical Operator
///Logical AND(&&)(if both are true return true)
////Driver Eligibility
let age3 = 25;
let hasLicense = true;
if (age3 >= 18 && hasLicense) {
  console.log("Can drive");
} else {
  console.log("Cannot drive");
}
////Grade Range
let score2 = 85;
if (score2 >= 80 && score <= 100) {
  console.log("Grade A");
}
////Login Validation
let userName = "admin";
let password2 = "secret";
if (username === "admin" && password2 === "secret") {
  console.log("Access granted");
} else {
  console.log("Acces denied");
}
////Weekened and Good Weather
let isWeekend = true;
let isSunny = true;
if (isWeekend && isSunny) {
  console.log("Let's go to the beach!");
}
///Logical OR(||)(if atleast one is true return true)
////Weekend Check
let day = "Saturday";
if (day === "Saturday" || day === "Sunday") {
  console.log("It's he weekend");
}
////Free Admission
let age4 = 65;
if (age4 < 5 || age > 60) {
  console.log("Free admission");
} else {
  console.log("Regular price");
}
////Holiday or Birthday
let isHoliday = false;
let isBirthday = true;
if (isHoliday || isBirthday) {
  console.log("Day off!");
}
////Emergency Contact
let isEmergency = true;
let isVIP = false;
if (isEmergency || isVIP) {
  console.log("Priority access");
}
///Logical NOT(!)(true->false,fasle->true)
////Not logged In
let isLoggedIn = false;
if (!isLoggedIn) {
  console.log("Please log in");
}
////Not a weekend
let isWeekend1 = false;
if (!isWeekend1) {
  console.log("Time to work!");
}
////Inventing Condition
console.log(!5 > 3);
console.log(!10 < 2);
console.log(!true);
console.log(!false);
////Not Empty
let username1 = "";
if (!username1) {
  console.log("Username is required");
}
/////Combining Logical operator
////Voting Eligibility
let age5 = 25;
let isCitizen = true;
let hasVoted = false;
if (age5 >= 18 && isCitizen && !hasVoted) {
  console.log("Eligible for vote");
}
////Discount Eligibility
let age6 = 70;
let isStudent1 = false;
if (age > 60 || isStudent1) {
  console.log("10% discount apples");
}
////Access Control
let isAdmin = false;
let isModerator = true;
let isOwner = false;
if (isAdmin || isModerator || isOwner) {
  console.log("Access granted");
}
////Complex Validation
let temperature2 = 25;
let isRaining = false;
if ((temperature2 > 20 && temperature < 30) && !isRaining) {
  console.log("Perfect weather for a picnis!");
}
/////Operator Precedence
let result = true || false && false;
//evaluates as:true ||(false && false)
//=true || fasle
//=true
//Use parentheses for clarity
let clearer = (true || false) && false;//=fasle

///Truthy and Falsy Values
////Checking Strings
let username2 = "";
if (username2) {
  console.log("Welcome," + username2);
} else {
  console.log("Please enter a username2");
}
////Checking Numbers
let score3 = 0;
if (score3) {
  console.log("You have" + score3 + "points");
} else {
  console.log("No points yet");
}
////Multiple Checks
if ("hello") {
  console.log("Truthy!");//This run
}
if (0) {
  console.log("This won't run");//0 is falsy
}
if ("") {
  console.log("This won't run");//Empty string is falsy
}
if ([]) {
  console.log("Arrays are truthy!");//This runs
}
////Practical USe
let userInput = prompt("Enter your name:");
if (userInput) {
  alert("Hello," + userInput);
} else {
  alert("You didn't enter a name");
}

///Switch Statement
////Traffic lights
let signal = "yellow";
switch (signal) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Caution");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid Signal");
}
////Day of the Week
let day1 = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thrusday");
    break;
  case 5:
    console.log("Friday");
    break;
  default:
    console.log("Weekend");
}
////Multiple cases for same code
let day2 = "Saturday";
switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  case "Monday":
  case "Tuesdsay":
  case "Wednesday":
  case "Thrusday":
  case "Friday":
    console.log("Weekday");
    break;
  default:
    console.log("Invalid day");
}
////Grade Feedback
let grade = "B";
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Good job!");
    break;
  case "C":
    console.log("You passed");
    break;
  case "D":
    console.log("Needs improvement");
    break;
  case "F":
    console.log("Failed");
    break;
  default:
    console.log("Invalid grade");
}
////What happens without 'break'
let signal1 = "yellow";
switch (signal1) {
  case "yellow":
    console.log("Caution");
  // Missing break!
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid");
}//caution
//go
//(falls through to next case!)

///switch vs if else
////      //Better with switch
let color = "blue";
switch (color) {
  case "red":
  case "blue":
}
////     //Better with if-else
let age7 = 25;
if (age7 < 18) { }
else if (age7 >= 18 && age < 65) { }
else { }

/// User Interaction
///1.alert (Display a message box to the user.Block code execution until user clicks "ok".)
alert("Your message here");
////with vaiable
let userName1 = "Alice";
alert("Hello," + userName1 + "!");
////With template literals
let score4 = 95;
alert("Your score is ${score}!");
////Notification
alert("File has been deleted successfully");
///2.prompt(Display a dailog box asking for user input.Return the entered value as a string)
//// Type Conversion
let age8 = prompt("Enter your age:");
console.log(typeof age8); // "string"
// Convert to number
let ageNum = Number(age8);
console.log(typeof ageNum); // "number"
////Getting Name
let userName2 = prompt("What is your name?");
console.log("Hello," + userName2);
////Getting Age with Conversion
let ageStr = prompt("Enter your age:");
let age9 = Number(ageStr);
if (age9 >= 18) {
  alert("You are an adult");
} else {
  alert("You are a minor");
}
////With Default Value
let color1 = prompt("Favorite color?", "blue");
console.log(color1);
// If user leaves empty and clicks OK, returns "blue"
////Calculator
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let sum = num1 + num2;
alert(`The sum is: ${sum}`);

///Combining prompt() with Conditionals
////Temperature Check
let temp = Number(prompt("What's the temperature?"));
if (temp > 30) {
  alert("It's hot!");
} else if (temp > 20) {
  alert("It's warm");
} else {
  alert("It's cold");
}
////Grade Calculator
let score5 = Number(prompt("Enter your score:"));
let grade1;
if (score5 >= 90) {
  grade1 = "A";
} else if (score5 >= 80) {
  grade1 = "B";
} else if (score5 >= 70) {
  grade1 = "C";
} else {
  grade1 = "F";
}
alert(`Your grade is: ${grade1}`);
////Simple Login
let username3 = prompt("Enter username:");
let password3 = prompt("Enter password:");
if (username3 === "admin" && password3 === "1234") {
  alert("Login successful!");
} else {
  alert("Invalid credentials");
}
////Number Guessing
let secretNumber = 7;
let guess = Number(prompt("Guess the number (1-10):"));
if (guess === secretNumber) {
  alert("Correct! You won!");
} else {
  alert("Wrong! The number was " + secretNumber);
}

///Practice Examples
////Divisibility Checker
let num3 = Number(prompt("Enter a number"));
if (num3 % 10 === 0) {
  console.log("Good");
} else {
  console.log("Bad");
}
////User Profile
let name1 = prompt("What is your name?");
let ageA = prompt("What is your age?");
alert(`${name1} is ${ageA} years old.`);
////Quarterly Months
let quarter = Number(prompt("Enter quarter (1-4):"));
switch (quarter) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June");
    break;
  case 3:
    console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Invalid quarter");
}
////Golden String
let str = prompt("Enter a string:");
if ((str[0] === 'A' || str[0] === 'a') && str.length > 5) {
  console.log("Golden string!");
} else {
  console.log("Not a golden string");
}
////Largest of Three Numbers
let num4 = Number(prompt("Enter first number:"));
let num5 = Number(prompt("Enter second number:"));
let num6 = Number(prompt("Enter third number:"));
let largest;
if (num4 >= num5 && num4 >= num5) {
  largest = num4;
} else if (num5 >= num4 && num5 >= num6) {
  largest = num5;
} else {
  largest = num6;
}
alert(`The largest number is: ${largest}`);
////Shopping Discount
let total = Number(prompt("Enter cart total:"));
if (total > 100) {
  let discount = total * 0.2; // 20% off
  total = total - discount``;
  alert(`20% discount applied! New total: $${total}`);
} else if (total > 50) {
  let discount = total * 0.1; // 10% off
  total = total - discount;
  alert(`10% discount applied! New total: $${total}`);
} else {
  alert(`Total: $${total}`);
}
//// Leap Year Checker
let year = Number(prompt("Enter a year"));
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  alert(`${year} is a leap year`);
} else {
  alert(`${year} is not a leap year`);
}

///Common Mistakes to Avoid
////Forgetting braces with if statements
// Wrong (no braces)
if (age > 18)
  console.log("Adult");
console.log("Can vote"); // Always runs!
// Correct
if (age > 18) {
  console.log("Adult");
  console.log("Can vote");
}
////Using = instead of === in conditions
// Wrong (assignment, not comparison)
if (age = 18) { }
// Correct
if (age === 18) { }
////Forgetting break in switch
// Wrong
switch (day) {
  case 1:
    console.log("Monday"); // Falls through!
  case 2:
    console.log("Tuesday");
}
// Correct
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
}
////Not converting prompt() results
// Wrong
let ageB = prompt("Age:");
if (ageB > 18) { } // String comparison!
// Correct
let ageC = Number(prompt("Age:"));
if (ageC > 18) { }

///Quick Reference
// if statement
if (condition) { }
// if-else
if (condition) { } else { }
// if-else if-else
if (condition1) { }
else if (condition2) { }
else { }
// Logical AND
if (condition1 && condition2) { }
// Logical OR
if (condition1 || condition2) { }
// Logical NOT
if (!condition) { }
// Switch
switch (variable) {
  case value1:
    // code
    break;
  case value2:
    // code
    break;
  default:
  // code
}
// User interaction
alert("Message");
let input = prompt("Question");
let num = Number(prompt("Number?"));