//Answer1
let numbers = [10, 20, 30, 40, 50, 60, 70];
let findex = numbers.slice(2, 5);
let lelement = numbers.slice(3);
console.log(findex);
console.log(lelement);
console.log(numbers);

//Answer2
let colors = ["red", "green", "blue", "yellow", "purple", "orange"];
let removedelements = colors.splice(2, 2);
console.log(removedelements);
console.log(colors);

//Answer3
let numbers1 = [1, 2, 3, 7, 8, 9];
let addelement = numbers1.splice(3, 0, 4, 5, 6);
console.log(addelement);
console.log(numbers1);

//Answer4
let fruits = ["banana", "apple", "mango", "cherry", "orange"];
let sortedFruits = fruits.sort();
let nums = [5, 10, 1, 100, 25];
let sortedNums = nums.sort();
console.log(sortedFruits);
console.log(sortedNums);

//Answer5
let scores = [78, 92, 85, 88, 95, 73];
console.log(scores.sort((a, b) => a - b));
console.log(scores.sort((a, b) => b - a));

//Answer6
let words = ["JavaScript", "is", "awesome"];
let spaceWords = words.join(" ");
let hyphrnatedWords = words.join("-");
console.log(spaceWords);
console.log(hyphrnatedWords);
console.log(words.join(""));

//Answer7
let dateArray = ["2024", "12", "25"];
let fdated = dateArray.join("/");
console.log(fdated);
let hyphenDate = dateArray.join("-");
console.log(hyphenDate);
let time = ["14", "30", "00"];
let updatedTime = time.join(":");
console.log(updatedTime);
console.log(dateArray);

//Answer8
let numbers2 = [1, 2, 3, 4, 5];
console.log(numbers2.toString());
console.log(typeof numbers2);
console.log(numbers.join());

//Answer9
let grid = [[1, 2], [3, 4], [5, 6]];
console.log(grid.toString([1, 2], [3, 4], [5, 6]));
console.log(grid.join([1, 2], [3, 4], [5, 6]));

//Answer10
let arr1 = new Array();
let arr2 = new Array(5);
let arr3 = new Array(10, 20, 30);
console.log(arr1);
console.log(arr1.length);
console.log(arr2);
console.log(arr2.length);
console.log(arr3);
console.log(arr3.length);

//Answer11
let arr4 = new Array(4);
arr4 = new Array("a", "b", "c", "d");
console.log(arr4);
let arr5 = ["a", "b", "c", "d"];
console.log(arr5);

//Answer12
let arr6 = [1, 2, 3];
let str = "hello";
let num = 123;
let obj = { name: "John" };
console.log("Is [1,2,3] an array?", Array.isArray(arr6));
console.log("Is \"hello\" an array?", Array.isArray(str));
console.log("Is 123 an array?", Array.isArray(num));
console.log("Is {name:\"John\"} an array?", Array.isArray(obj));

//ANswer13
let arr7 = [1, 2, 3];
if (Array.isArray(arr7)) {
  console.log(`It's an array with ${arr7.length} element`)
} else {
  console.log("Not an array");
}
let str1 = "hello";
if (Array.isArray(str1)) {
  console.log(`It's an array with ${str1.length} element`)
} else {
  console.log("Not an array");
}

//Answer14
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log("Element at row 0, column 2:", matrix[0][2]);
console.log("Element at row 2, column 0:", matrix[2][0]);
console.log("Center element:", matrix[1][1]);
matrix[1][1] = 50;
console.log("Updated matrix:", matrix);

//Answer15
let seats = [
  ["Alice", "Bob", "Charlie"],
  ["David", "Eve", "Frank"]
];
console.log("Person sitting at row 0,column1:", seats[0][1]);
console.log("Person sitting at row 0,column1:", seats[1][2]);
let temp = seats[0][0];
seats[0][0] = seats[1][2];
seats[1][2] = temp;
console.log("Updated seating chart:", seats);

//Answer16
let grades = [
  ["John", 85, 90, 88],
  ["Sarah", 92, 88, 95],
  ["Mike", 78, 85, 80]
];
console.log("John's second test score:", grades[0][2]);
console.log("Sarah's name:", grades[1][0]);
let miketotal = grades[2][1] + grades[2][2] + grades[2][3];
console.log("mike's total score:", miketotal);

//Answer17
let game = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["O", "X", "X"]
];
console.log(game[0][0]);
console.log(game[1][1]);
game[2][2] = "O";
for (let i = 0; i < game.length; i++) {
  console.log(game[i]);
}

//Answer18
let items = [10, 20, 30, 40, 50];
console.log(items.length);
console.log(items.length = 3);
console.log(items);
console.log(items[4]);

//Answer19
let numbers3 = [1, 2, 3];
numbers3[10] = 99;
console.log(numbers3);
console.log(numbers3.length);
console.log(numbers3[5]);
//if we change the length from 3-10 between elements will be empty instead of error

//Answer20
let words1 = [" hello ", " WORLD ", " JavaScript "];
let trimmedWords1 = [];
for (let i = 0; i < words1.length; i++) {
  trimmedWords1.push(words1[i].trim());
}
trimmedWords1.sort();
let result = trimmedWords1.join(" ");
console.log(result);

//Answer21
let morningTasks = ["Exercise", "Breakfast", "Study"];
let eveningTasks = ["Dinner", "Reading", "Sleep"];
let allTasks = morningTasks.concat(eveningTasks);
allTasks.splice(3, 0, "Lunch");
allTasks.sort();
console.log(allTasks);

//Answer22
let original = [1, 2, 3, 4, 5];
let reference = original;
let copy = original.slice();
reference[0] = 99;
copy[0] = 88;
console.log("Original array:", original);
console.log("Reference arrat:", reference);
console.log("Copy array:", copy);

//Answer23
let colors1 = ["red", "green", "blue"];
let palette1 = colors1;
let palette2 = colors1;
palette1.push("yellow");
console.log("colors:", colors);
console.log("palette1:", palette1);
console.log("palette2:", palette2);

//Answer24
let numbers3 = [10, 20, 30, 40, 50];
let first = numbers3.shift();
numbers3.push(first);
console.log("After first rotation:", numbers3);
first = numbers3.shift();
numbers3.push(first);
console.log("After second rotation:", numbers3);

//Answer25
let items1 = ["apple", "banana", "cherry", "date", "banana"];
let index = items1.indexOf("banana");
if (index !== -1) {
  items1.splice(index, 1);
}
console.log("Modified array:", items1);
let exists = items1.includes("banana");
console.log("Does banana still exist?", exists);

//Answer26
let data = [5, 10, 15, 20, 25];
let index3 = 7;
if (index3 < data.length) {
  console.log(`Value at index ${index3}:`, data[index3]);
} else {
  console.log("Index out of bounds");
}
index3 = 2;
if (index3 < data.length) {
  console.log(`Value at index ${index3}:`, data[index3]);
} else {
  console.log("Index out of bounds");
}

//Answer27
let input = [1, 2, 3];
if (Array.isArray(input)) {
  if (input.length > 0) {
    console.log("First element:", input[0]);
  } else {
    console.log("Array is empty");
  }
} else {
  console.log("Input is not an array");
}
input = "hello";
if (Array.isArray(input)) {
  if (input.length > 0) {
    console.log("First element:", input[0]);
  } else {
    console.log("Array is empty");
  }
} else {
  console.log("Input is not an array");
}

//ANswer28
let cart = [];
cart.push("Laptop");
cart.push("Mouse");
cart.push("Keyboard");
console.log("Total items in cart:", cart.length);
let removedItem = cart.pop();
console.log("Removed item:", removedItem);
console.log("Remaining items:", cart.join(", "));

//Answer29
let highScores = [150, 200, 180, 220, 190];
highScores.sort((a, b) => b - a);
console.log("Top score:", highScores[0]);
let topThree = highScores.slice(0, 3);
console.log("Top 3 scores:", topThree.join(" | "));

//Answer30
let allScores = [85, 92, 78, 95, 88, 73, 90];
let scoresCopy = allScores.slice();
scoresCopy.sort((a, b) => a - b);
scoresCopy.shift();
scoresCopy.pop();
let sum = 0;
for (let i = 0; i < scoresCopy.length; i++) {
  sum += scoresCopy[i];
}
let average = sum / scoresCopy.length;
console.log("Average score (after removing highest & lowest):", average);

//Answer31
let tasks = ["Task1", "Task2", "Task3", "Task4"];
let completedTask = tasks.shift();
tasks.push(completedTask);
let indexTask3 = tasks.indexOf("Task3");
if (indexTask3 !== -1) {
  tasks.splice(indexTask3, 0, "Task2.5");
}
let removeIndex = tasks.indexOf("Task3");
if (removeIndex !== -1) {
  tasks.splice(removeIndex, 1);
}
for (let i = 0; i < tasks.length; i++) {
  console.log(`${i + 1}. ${tasks[i]}`);
}

//Answer32
let numbers4 = [1, 10, 2, 20, 3, 30];
let defaultSorted = numbers4.slice();
defaultSorted.sort();
console.log("Sorted without compare function:", defaultSorted);
let numericSorted = numbers4.slice();
numericSorted.sort((a, b) => a - b);
console.log("Sorted with numeric compare:", numericSorted);
// - sort() without a compare function converts numbers to strings
//   and sorts them lexicographically (dictionary order).
// - Example: "10" comes before "2".
// - sort((a, b) => a - b) compares numbers numerically,
//   giving the correct numeric order.

//Answer33
let sparse = [1, , , 4, , 6];
console.log("Length of sparse array:", sparse.length);
console.log("Value at index 2:", sparse[2]);
sparse.push(7);
console.log("Updated sparse array:", sparse);
console.log("New length:", sparse.length);
