//Nested Loops with Arrays
///Nested for Loops
////Example: Basic Pattern
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`i=${i}, j=${j}`);
  }
}
////Example: Multiplication Table
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    console.log(`${i} * ${j} = ${i * j}`);
  }
}
////Example: Star Pattern - Right Triangle
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}
////Example: Number Grid
for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line += col + " ";
  }
  console.log(line);
}
////Example: Square Pattern
let size = 5;
for (let i = 1; i <= size; i++) {
  let row = "";
  for (let j = 1; j <= size; j++) {
    row += "# ";
  }
  console.log(row);
}

//for Loops with Nested Arrays
////Example: Simple 2D Array
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(matrix[i][j]);
  }
}
////Example: Teams and Players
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
////Example: Student Grades
let grades = [
  [85, 90, 78], // Student 1
  [92, 88, 95], // Student 2
  [76, 82, 80] // Student 3
];
for (let i = 0; i < grades.length; i++) {
  let sum = 0;
  for (let j = 0; j < grades[i].length; j++) {
    sum += grades[i][j];
  }
  let average = sum / grades[i].length;
  console.log(`Student ${i + 1} average: ${average.toFixed(2)}`);
}
////Example: Sum All Elements in 2D Array
let numbers = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let total = 0;
for (let i = 0; i < numbers.length; i++) {
  for (let j = 0; j < numbers[i].length; j++) {
    total += numbers[i][j];
  }
}
console.log(`Total sum: ${total}`);
////Example: Find Element in 2D Array
let data = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90]
];
let searchFor = 50;
let found = false;
for (let i = 0; i < data.length; i++) {
  for (let j = 0; j < data[i].length; j++) {
    if (data[i][j] === searchFor) {
      console.log(`Found ${searchFor} at [${i}][${j}]`);
      found = true;
      break;
    }
  }
  if (found) break;
}

//Nested for...of Loops
////Example: Basic Nested for...of
let groups = [
  ["A", "B", "C"],
  ["D", "E"],
  ["F", "G", "H", "I"]
];
for (let group of groups) {
  for (let item of group) {
    console.log(item);
  }
}
////Example: Departments and Employees
let company = [
  ["Alice", "Bob", "Charlie"],
  ["David", "Eve"],
  ["Frank", "Grace"]
];
for (let department of company) {
  for (let employee of department) {
    console.log(employee);
  }
}
////Example: Count Total Items
let inventory = [
  [10, 20, 15],
  [5, 8],
  [30, 12, 25, 18]
];
let totalItems = 0;
for (let shelf of inventory) {
  for (let count of shelf) {
    totalItems += count;
  }
}
console.log(`Total items: ${totalItems}`);
////Example: Flatten Nested Array
let nested = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9]
];
let flat = [];
for (let subArray of nested) {
  for (let element of subArray) {
    flat.push(element);
  }
}
console.log(flat);
////Example: Words in Sentences
let paragraphs = [
  ["Hello", "world"],
  ["JavaScript", "is", "awesome"],
  ["Loops", "are", "powerful"]
];
for (let sentence of paragraphs) {
  let line = "";
  for (let word of sentence) {
    line += word + " ";
  }
  console.log(line.trim());
}

//for...of Loops with Nested Arrays
////Example: Print All Values
let matrix1 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
for (let row of matrix1) {
  for (let value of row) {
    console.log(value);
  }
}
////Example: Shopping Lists
let shoppingLists = [
  ["milk", "bread", "eggs"],
  ["apple", "banana"],
  ["chicken", "rice", "beans", "salad"]
];
let listNumber = 1;
for (let list of shoppingLists) {
  console.log(`List ${listNumber}:`);
  for (let item of list) {
    console.log(` - ${item}`);
  }
  listNumber++;
}
////Example: Temperature Data
let weeklyTemps = [
  [72, 75, 78], // Week 1
  [68, 70, 73, 76], // Week 2
  [80, 82] // Week 3
];
for (let week of weeklyTemps) {
  let sum = 0;
  for (let temp of week) {
    sum += temp;
  }
  let avg = sum / week.length;
  console.log(`Average: ${avg.toFixed(1)}°F`);
}
////Example: Find Maximum in 2D Array
let scores = [
  [78, 92, 85],
  [88, 95, 79],
  [90, 87, 93]
];
let max = scores[0][0];
for (let row of scores) {
  for (let score of row) {
    if (score > max) {
      max = score;
    }
  }
}
console.log(`Highest score: ${max}`);
////Example: Courses and Topics
let courses = [
  ["HTML", "CSS", "JavaScript"],
  ["Python", "Django"],
  ["React", "Node.js", "MongoDB", "Express"]
];
console.log("Available Courses:");
for (let course of courses) {
  let topics = "";
  for (let topic of course) {
    topics += topic + ", ";
  }
  console.log(topics.slice(0, --2));
}

//Comparison: for vs for...of with Nested Arrays
///Using for Loop (with indices)
let data2 = [
  [10, 20],
  [30, 40, 50]
];
for (let i = 0; i < data2.length; i++) {
  for (let j = 0; j < data2[i].length; j++) {
    console.log(`data[${i}][${j}] = ${data2[i][j]}`);
  }
}
///Using for...of Loop (without indices)
let data1 = [
  [10, 20],
  [30, 40, 50]
];
for (let row of data1) {
  for (let value of row) {
    console.log(value);
  }
}

//Practical Examples
////Example: Tic-Tac-Toe Board
let board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["X", "O", "X"]
];
for (let row of board) {
  let line = "";
  for (let cell of row) {
    line += cell + " ";
  }
  console.log(line);
}
////Example: Class Roster by Grade
let students = [
  ["Alice", "Bob", "Charlie"], // Grade 10
  ["David", "Eve"], // Grade 11
  ["Frank", "Grace", "Henry", "Ivy"] // Grade 12
];
let grade = 10;
for (let classroom of students) {
  console.log(`Grade ${grade}:`);
  for (let student of classroom) {
    console.log(` ${student}`);
  }
  grade++;
}
////Example: RGB Color Values
let colors = [
  [255, 0, 0], // Red
  [0, 255, 0], // Green
  [0, 0, 255] // Blue
];
let colorNames = ["Red", "Green", "Blue"];
let index = 0;
for (let rgb of colors) {
  let values = "";
  for (let value of rgb) {
    values += value + ", ";
  }
  console.log(`${colorNames[index]}: rgb(${values.slice(0, --2)})`);
  index++;
}
////Example: Monthly Sales Data
let quarterlySales = [
  [15000, 18000, 21000], // Q1
  [19000, 22000, 25000], // Q2
  [23000, 26000, 28000] // Q3
];
let quarter = 1;
for (let months of quarterlySales) {
  let total = 0;
  for (let sales of months) {
    total += sales;
  }
  console.log(`Q${quarter} Total: $${total}`);
  quarter++;
}
////Example: Seating Arrangement
let cinema = [
  ["A1", "A2", "A3"],
  ["B1", "B2", "B3", "B4"],
  ["C1", "C2"]
];
console.log("Seating Chart:");
for (let row of cinema) {
  let seats = "";
  for (let seat of row) {
    seats += `[${seat}] `;
  }
  console.log(seats);
}

//Quick Reference
// Nested for loop
for (let i = 0; i < outer; i++) {
  for (let j = 0; j < inner; j++) {
    // Code here
  }
}
// for loop with nested array
let arr = [[1, 2], [3, 4]];
for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr[i].length; j++) {
    console.log(arr[i][j]);
  }
}
// Nested for...of
for (let subArray of array) {
  for (let element of subArray) {
    console.log(element);
  }
}
// for...of with nested array
let data3 = [[1, 2], [3, 4]];
for (let row of data3) {
  for (let value of row) {
    console.log(value);
  }
}