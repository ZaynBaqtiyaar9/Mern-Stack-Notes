//Loops
///Before
console.log("Hello");
console.log("Hello");
console.log("Hello");
//97 more 
///with loop
for (let i = 0; i < 100; i++) {
  console.log("Hello");
}

//for loop
////example:print numbers 1-5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
////example:print odd numbers from 1-5
for (let i = 1; i <= 5; i += 2) {
  console.log(i);
}
////example:print even number from 2-10
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}
////example:Multiplication table of 5
for (let i = 1; i <= 10; i++) {
  console.log(`5*${i} = ${5 * i}`);
}
////example:Countdown from 10-1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Blast off!");

//Infinite loops
////1.Missing updation
// for (let i = 1; i <= 5;) {
//   console.log(i);
// }
////wrong Updation direction
// for(let i=1;i>=0;i++){
//   console.log(i);
// }
////Omiting the condition
// for(let i=1;i>=0;i++){
//   console.log(i);
// }

//Nested for loops
///syntax
// for (let i = 1; i <= outerLimit; i++) {
//   for (let j = 1; j <= innerLimit; j++) {
//     //inner loop code
//   }
// }
////Basic
for (let i = 1; i <= 3; i++) {
  console.log(`Outer loop:${i}`);
  for (let j = 1; j <= 3; j++) {
    console.log(`Inner Loop:${j}`);
  }
}
////Multiplication table(1-5)
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += (i * j) + "\t";
  }
  console.log(row);
}
////Pattern printing-Right Triangle
for (let i = 1; i <= 5; i++) {
  let pattern = "";
  for (let j = 1; j <= i; j++) {
    pattern += "* ";
  }
  console.log(pattern);
}
////Number Grid
for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line += `(${row},${col})`;
  }
  console.log(line);
}
////Inverted Triangle Pattern
for (let i = 5; i >= 1; i--) {
  let pattern = "";
  for (let j = 1; j <= i; j++) {
    pattern += "* ";
  }
  console.log(pattern);
}

//while loop
////Example:Count from 1-5
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
////Sum Numbers Until Taret Reached
let sum = 0;
let num = 1;
while (sum < 30) {
  sum += num;
  console.log(`Added ${num},sum is now ${sum}`);
  num++;
}
console.log(`Final sum:${sum}`);
////Password Validation
let password = "";
let attempts = 0;
while (password !== "secret123" && attempts < 3) {
  password = prompt("Enter password:");
  attempts++;

  if (password === "secret123") {
    console.log("Access granted!");
  } else if (attempts < 3) {
    console.log(`Wrong password,${3 - attempts} attempts remaining.`);
  } else {
    console.log("Access denied.Too many attempts.");
  }
}
////Example:Halving Until Below Threshold
let number = 1000;
while (number > 1) {
  number = number / 2;
  console.log(number);
}
////Finding First Power of 2 Greater Than Value
let target = 1000;
let power = 1;
let exponent = 0;
while (power <= target) {
  exponent++;
  power = 2 ** exponent;
}
console.log(`2^${exponent} = ${power} is the first power of 2 greater than ${target}`);

//do...while loop
////Menu System
let choice;
do {
  console.log("Menu:");
  console.log("1.Play");
  console.log("2.Settings");
  console.log("3.Exit");
  choice = prompt("Enter your choice:");
  if (choice === "1") {
    console.log("Starting game...");
  } else if (choice === "2") {
    console.log("Opening seting...");
  }
} while (choice !== "3");
console.log("Goodbye!");
////Example:Dice Roll Until Six
let roll;
let attempts1 = 0;
do {
  roll = Math.floor(Math.random() * 6) + 1;
  attempts++;
  console.log(`Roll ${attempts}: ${roll}`);
} while (roll !== 6);
console.log(`Got a 6 after ${attempts1} attempts1`);
////Example:Input Validation-Must be Positive
let numbers;
do {
  number = prompt("Enter a positive number:");
  number = Number(number);
  if (number <= 0 || isNaN(number)) {
    console.log("Invalid input,Please enter a positive number.");
  }
} while (number <= 0 || isNaN(number));
console.log(`You entered:${number}`);
////Coundown with At Least One Execution
let count = 0;
do {
  console.log(`Count: ${count}`);
  count++;
} while (count < 0);
////ATM Withdrawal
let balance = 1000;
let continueTransaction;
do {
  let amount = Number(prompt(`Balance: $${balance},Enter withdrawal amount:`));
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    console.log(`Withdrew $${amount},New balance:$${balance}`);
  } else {
    console.log("Invalid amount.")
  }
  continueTransaction = prompt("Another transaction?(yes/no)");
} while (continueTransaction === "yes" && balance > 0);
console.log(`Final balance:$${balance}`);

//Loop Control: break and continue
/// break Statement
////Example:Find First Number Divisible by 7
for (let i = 1; i = 100; i++) {
  if (i % 7 === 0) {
    console.log(`First number divisible by 7:${i}`);
    break;
  }
}
////Example: Search in Array
let fruits = ["apple", "banana", "orange", "grape", "mango"];
let searchFor = "orange";
let found = false;
for (let i = 0; i < fruits.length; i++) {
  if (fruits[i] === searchFor) {
    console.log(`Found ${searchFor} at index ${i}`);
    found = true;
    break;
  }
}
if (!found) {
  console.log(`${searchFor} not found`);
}
////Example: Password Attempts Limit
let correctPassword = "secret123";
let maxAttempts = 3;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
  let password = prompt(`Attempt ${attempt}: Enter password`);

  if (password === correctPassword) {
    console.log("Access granted!");
    break; // Exit loop on successful login
  } else if (attempt === maxAttempts) {
    console.log("Access denied. No more attempts.");
  } else {
    console.log("Wrong password. Try again.");
  }
}
///continue Statement
for (let i = 0; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}
////Example: Print Only Even Numbers Using continue
for (let i = 1; i <= 10; i++) {
  if (i % 2 !== 0) {
    continue;
  }
  console.log(i);
}

//Iterating Over Arrays
////Example: Print All Array Elements
let cities = ["London", "Paris", "Tokyo", "NewYork", "Sydney"];
for (let i = 0; i < cities.length; i++) {
  console.log(`${i}`);
}
////Example: Calculate Sum of Numbers
let scores = [85, 92, 78, 95, 88];
let sum1 = 0;
for (let i = 0; i < scores.length; i++) {
  sum1 += scores[i];
}
let average = sum1 / scores.length;
console.log(`Total: ${sum1}, Average: ${average}`);
////Example: Find Maximum Value
let numbers1 = [23, 67, 12, 89, 45, 91, 34];
let max = numbers1[0];
for (let i = 1; i < numbers1.length; i++) {
  if (numbers1[i] > max) {
    max = numbers1[i];
  }
}
console.log(`Maximum value: ${max}`);
////Example: Reverse Print an Array
let colors = ["red", "green", "blue", "yellow"];
console.log("Original order:");
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}
console.log("\nReverse order:");
for (let i = colors.length - 1; i >= 0; i--) {
  console.log(colors[i]);
}
////Example: Filter Array (Create New Array with Conditions)
let ages = [12, 25, 17, 30, 15, 40, 19];
let adults = [];
for (let i = 0; i < ages.length; i++) {
  if (ages[i] >= 18) {
    adults.push(ages[i]);
  }
}
console.log("Adults:", adults);

//Nested Arrays (2D Arrays)
////Example: Iterate Through 2D Array
let teams = [
  ["Alice", "Bob"],
  ["Charlie", "David"],
  ["Eve", "Frank"]
];
for (let i = 0; i < teams.length; i++) {
  console.log(`Team ${i + 1}:`);
  for (let j = 0; j < teams[i].length; j++) {
    console.log(` - ${teams[i][j]}`);
  }
}
////Example: 2D Array - Student Grades
let grades = [
  [85, 90, 78], // Student 1's scores
  [92, 88, 95], // Student 2's scores
  [76, 82, 80] // Student 3's scores
];
for (let student = 0; student < grades.length; student++) {
  let sum = 0;
  for (let test = 0; test < grades[student].length; test++) {
    sum += grades[student][test];
  }
  let average = sum / grades[student].length;
  console.log(`Student ${student + 1} average: ${average.toFixed(2)}`);
}
////Example: Matrix Addition
let matrix1 = [[1, 2], [3, 4]];
let matrix2 = [[5, 6], [7, 8]];
let result = [];
for (let i = 0; i < matrix1.length; i++) {
  result[i] = [];
  for (let j = 0; j < matrix1[i].length; j++) {
    result[i][j] = matrix1[i][j] + matrix2[i][j];
  }
}
console.log(result);

//The for...of Loop
////Example: Iterate Through Array
let colors1 = ["Red", "Blue", "Green", "Yellow"];
for (let color of colors1) {
  console.log(color);
}
////Example: Sum Array Elements
let prices = [19.99, 29.99, 49.99, 9.99];
let total = 0;
for (let price of prices) {
  total += price;
}
console.log(`Total: $${total.toFixed(2)}`);
////Example: Iterate Through String
let word = "JavaScript";
for (let char of word) {
  console.log(char);
}
////Example: Count Vowels in String
let sentence = "Hello World";
let vowels = "aeiouAEIOU";
let count2 = 0;
for (let char of sentence) {
  if (vowels.includes(char)) {
    count2++;
  }
}
console.log(`Number of vowels: ${count2}`);
////Example: Nested for...of with 2D Array
let departments = [
  ["Alice", "Bob", "Charlie"],
  ["David", "Eve"],
  ["Frank", "Grace", "Henry", "Ivy"]
];
for (let department of departments) {
  for (let employee of department) {
    console.log(employee);
  }
}

//Practical Application: Guessing Game
////Example: Favorite Movie Guessing Game
let favoriteMovie = "Inception";
let guess = "";
while (guess !== favoriteMovie && guess !== "quit") {
  guess = prompt("Guess my favorite movie (or type 'quit' to give up):");

  if (guess === favoriteMovie) {
    console.log("Correct! You guessed it!");
  } else if (guess === "quit") {
    console.log(`You gave up. It was ${favoriteMovie}.`);
  } else {
    console.log("Wrong!Try again");
  }
}
////Example: Number Guessing Game with Hints
let secretNumber = Math.floor(Math.random() * 100) + 1; // Random 1-100
let guess1 = 0;
let attempts2 = 0;
while (guess1 !== secretNumber) {
  guess1 = Number(prompt("Guess a number between 1 and 100:"));
  attempts2++;

  if (guess1 === secretNumber) {
    console.log(`Correct! You guessed it in ${attempts2} attempts!`);
  } else if (guess1 < secretNumber) {
    console.log(" Too low!Try higher");
  } else {
    console.log("Too high!Try lower ");
  }
}
////Example: Word Scramble Game
let words = ["javascript", "programming", "computer", "developer"];
let word1 = words[Math.floor(Math.random() * words.length)];
let scrambled = word1.split('').sort(() => Math.random() - 0.5).join('');
console.log(`Unscramble this word: ${scrambled}`);
let guess2 = "";
while (guess2 !== word) {
  guess2 = prompt("Your answer:").toLowerCase();

  if (guess2 === word1) {
    console.log("Correct!");
  } else {
    console.log("Try again!");
  }
}
////Example: Rock Paper Scissors (Best of 3)
let playerWins = 0;
let computerWins = 0;
let choices = ["rock", "paper", "scissors"];
while (playerWins < 2 && computerWins < 2) {
  let playerChoice = prompt("Choose: rock, paper, or scissors").toLowerCase();
  let computerChoice = choices[Math.floor(Math.random() * 3)];

  console.log(`You: ${playerChoice}, Computer: ${computerChoice}`);

  if (playerChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerWins++;
    console.log(`You win this round! Score: You ${playerWins} - ${computerWins} Computer`);
  } else {
    computerWins++;
    console.log(`Computer wins this round! Score: You ${playerWins} - ${computerWins} Computer`);
  }
}
if (playerWins > computerWins) {
  console.log("You won the game!");
} else {
  console.log("Computer won the game!");
}
////Example: Simple Quiz Game
let questions = [
  { q: "What is 5 + 3?", a: "8" },
  { q: "Capital of France?", a: "paris" },
  { q: "How many days in a week?", a: "7" }
];
let score = 0;
for (let item of questions) {
  let answer = prompt(item.q).toLowerCase();

  if (answer === item.a.toLowerCase()) {
    console.log("Correct!");
    score++;
  } else {
    console.log(`Wrong! The answer was ${item.a}`);
  }
}
console.log(`Final Score: ${score}/${questions.length}`);

//Quick Reference
// For Loop
for (let i = 0; i < 10; i++) {
  console.log(i);
}
// While Loop
let i1 = 0;
while (i1 < 10) {
  console.log(i1);
  i1++;
}
// Do-While Loop
let j = 0;
do {
  console.log(j);
  j++;
} while (j < 10);
// For...of Loop
let arr = [1, 2, 3];
for (let num of arr) {
  console.log(num);
}
// Break
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i); // 0,1,2,3,4
}
// Continue
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i); // 0,1,3,4
}

