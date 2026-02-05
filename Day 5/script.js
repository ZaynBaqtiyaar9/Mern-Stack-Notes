//Answer1
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//Answer2
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

//Answer3
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Blast off!");

//Answer4
for (let i = 1; i <= 10; i++) {
  console.log(`7 * ${i} = ${7 * i}`);
}

//Answer5
let sum = 0;

for (let i = 1; i <= 20; i++) {
  sum += i;
}

console.log("Sum:", sum);

//Answer6
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= 4; j++) {
    row += j + " ";
  }
  console.log(row);
}

//Answer7
for (let i = 1; i <= 5; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "* ";
  }
  console.log(stars);
}

//Answer8
let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

//Answer9
let sum2 = 0;
let count = 0;
let number = 1;

while (sum2 < 50) {
  sum2 += number;
  number++;
  count++;
}

console.log("Final sum:", sum);
console.log("Numbers added:", count);

//Answer10
let choice;

do {
  choice = prompt("Menu: Type 'hello' or 'exit'");

  if (choice === "hello") {
    console.log("Hello to you too!");
  } else if (choice === "exit") {
    console.log("Goodbye!");
  }
} while (choice !== "exit");

//Answer11
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("First number divisible by both 3 and 5:", i);
    break;
  }
}

//Answer12
for (let i = 1; i <= 10; i++) {
  if (i === 3 || i === 6 || i === 9) {
    continue;
  }
  console.log(i);
}

//Answer13
let cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];

for (let i = 0; i < cities.length; i++) {
  console.log(i + ": " + cities[i]);
}

//Answer14
let numbers = [10, 25, 30, 45, 20];
let sum1 = 0;

for (let i = 0; i < numbers.length; i++) {
  sum1 += numbers[i];
}

console.log("Sum:", sum1);

//Answer15
let scores = [78, 92, 85, 99, 88, 76];
let max = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > max) {
    max = scores[i];
  }
}

console.log("Maximum score:", max);

//Answer16
let teams = [
  ["Alice", "Bob"],
  ["Charlie", "David"],
  ["Eve", "Frank"]
];

for (let i = 0; i < teams.length; i++) {
  for (let j = 0; j < teams[i].length; j++) {
    console.log(teams[i][j]);
  }
}

//Answer17
let fruits = ["Apple", "Banana", "Orange", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}

//Answer18
let word = "LOOP";

for (let char of word) {
  console.log(char);
}

//Answer19
let sentence = "JavaScript is awesome";
let count1 = 0;

for (let char of sentence.toLowerCase()) {
  if ("aeiou".includes(char)) {
    count1++;
  }
}

console.log("Number of vowels:", count);

//Answer20
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

//Answer21
let original = [10, 20, 30, 40, 50];
let reversed = [];

for (let i = original.length - 1; i >= 0; i--) {
  reversed.push(original[i]);
}

console.log("Reversed array:", reversed);



