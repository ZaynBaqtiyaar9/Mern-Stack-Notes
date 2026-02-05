//foreach 
////Print al elements
let fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.forEach((fruit) => {
  console.log(fruit)
});
////Print  with index
let colors = ["Red", "Green", "Blue"];
colors.forEach((color, index) => {
  console.log(`${index}:${color}`);
});
////Calculate sum using external variable
let numbers = [10, 20, 30, 40, 50];
let sum = 0;
numbers.forEach((num) => {
  sum += num;
});
console.log(`Total:${sum}`);
////Add Formatted prices
let prices = [99, 149, 299, 499];
prices.forEach((price) => {
  console.log(`₹${price},00`);
});
////Push to another array
let names = ["alice", "bob", "charlie"];
let upperNames = [];
names.forEach((name) => {
  upperNames.push(name.toUpperCase());
});
console.log(upperNames);
////Print multiplication table
let numbers1 = [1, 2, 3, 4, 5];
numbers.forEach((num) => {
  console.log(`5*${num}=${5 * num}`);
});
////Working with objects
let students = [
  { name: "Rahul", age: 20 },
  { name: "Priya", age: 22 },
  { name: "Arjun", age: 19 },
];
student.forEach((student) => {
  console.log(`${student.name} is ${student.age} years old`);
});
////Checking conditions
let scores = [85, 92, 78, 45, 90];
scores.forEach((score) => {
  if (score >= 80) {
    console.log(`${score}-Excellent!`);
  } else {
    console.log(`${score}-Keep trying!`);
  }
});

//Map method
////Double all numbers
let numbers2 = [1, 2, 3, 4, 5];
let double = numbers2.map((num) => num * 2);
console.log(double);
console.log(numbers2);
////Convert to uppercase
let names1 = ["alice", "bob", "charlie"];
let upperNames1 = names.map((name) => name.toUpperCase());
console.log(upperNames1);
////Square all numbers 
let square = numbers1.map((num) => num ** 2);
console.log(squares);
////Extract object properties
let students1 = [
  { name: "John", marks: 85 },
  { name: "Sarah", marks: 92 },
  { name: "Mike", marks: 78 },
];
let names2 = students.map((student) => student.name);
console.log(names2);
////Add GST To Price
let prices1 = [100, 200, 150, 300];
let pricesWithGST = prices.map((price) => price * 1.18);
console.log(pricesWithGST);
////Create full names
let firstNames = ["Raj", "Priya", "Amit"];
let lastNames = ["Sharma", "Patel", "Kumar"];
let fullNames = firstNames.map((firstNames, index) => {
  return `${firstName} ${lastNames[index]}`;
});
console.log(fullNames);
////Format as currency
let amounts = [100, 250, 500, 1000];
let formatted = amounts.map((amount) => `₹${amount}.00`);
console.log(formatted);
////Create HTML elements
let items = ["Home", "About", "Services", "Contact"];
let menuItems = items.map((item) => `<li>${item}</li>`);
console.log(menuItems);
////Temperature conversion
let celsius = [0, 10, 20, 30, 40];
let fahrenheit = celsius.map((item) => (temp * 9 / 5) + 32);
console.log(fahrenheit);
////Add index to items
let fruits1 = ["Apple", "Banana", "Mango"];
let numberedList = fruits1.map((fruit, index) => `${index + 1},${fruits}`);
console.log(numberedList);

//filter Method
////Get even numbers
let numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evens = numbers3.map((num) => num % 2 === 0);
console.log(evens);
////Get odd numbers
let numbers4 = [15, 22, 31, 44, 7, 60];
let odds = numbers.filter((num) => num % 2 !== 0);
console.log(odds);
////Get passing grades
let grades = [45, 78, 89, 34, 92, 56, 67];
let passing = grades.filter((grade) => grade >= 50);
console.log(passing);
////Filter by string length
let words = ["hi", "hello", "bye", "goodbye", "hey"];
let longWords = words.filter((word) => word.length > 3);
console.log(longWords);
////Get adults only
let people = [
  { name: "John", age: 17 },
  { name: "Sarah", age: 22 },
  { name: "Mike", age: 15 },
  { name: "Emma", age: 25 },
  { name: "Tom", age: 16 },
];
let adults = people.filter((person) => person.age >= 18);
console.log(adults);
////Get names starting with 'A'
let names3 = ["Alice", "Bob", "Andrew", "Charlie", "Amanda"];
let aNames = names.filter((name) => names[0] === "A");
console.log(aNames);
////Filter affordable items
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 15000 }
];
let affordable = products.filter((product) => product.price <= 2000);
console.log(affordable);
////Remove specific items
let cart = ["apple", "banana", "apple", "mango", "apple", "orange"];
let withoutApples = cart.filter((item) => item !== "apple");
console.log(withoutApples);
////Get positive numbers
let numbers5 = [5, -3, 8, -1, 0, -7, 4];
let positives = numbers.filter((num) => num > 0);
console.log(positives);
////Get completed tasks
let task = [
  { task: "Buy milk", done: true },
  { task: "Clean room", done: false },
  { task: "Study", done: true },
  { task: "Exercise", done: false },
];
let completed = tasks.filter((item) => item.done === true);
console.log(completed);

//every Method
////Check if all are adults
let ages = [20, 25, 18, 30, 22];
let allAdults = ages.every((age) => age >= 18);
console.log(allAdults);
////Check if all numbers are positive
let numbers6 = [5, 10, 15, 20];
let allPositive = numbera.every((num) => num > 0);
console.log(allPositive);
////Check if all students passed
let marks = [78, 85, 92, 67, 89];
let allPassed = marks.every((mark) => mark >= 50);
console.log(allPassed);
////Check if all products are in stock
let products1 = [
  { name: "Laptop", inStock: true },
  { name: "Mouse", inStock: true },
  { name: "Keyboard", inStock: false }
];
let allAvailable = products.every((product) => product.inStock === true);
console.log(allAvailable);

//some method
////Check if any teenager exists
let ages1 = [20, 25, 17, 30, 22];
let hasTeenager = ages1.some((age) => age < 18);
console.log(hasTeenager);
////Check if any negative numbers
let numbers7 = [5, 10, -3, 20, 15];
let hasNegative = numbers.some((num) => num < 0);
console.log(hasNegative);
////Check is any student failed
let marks1 = [78, 85, 92, 45, 89];
let anyoneFailed = marks.some((mark) => mark < 50);
console.log(anyoneFailed);
////Check if any product is cheap
let prices2 = [1500, 2000, 450, 3000];
let hasCheapitem = prices.some((price) => price < 500);
console.log(hasCheapitem);
////Check if any task is incomplete
let tasks = [
  { task: "Buy milk", done: true },
  { task: "Clean room", done: false },
  { task: "Study", done: true }
];
let hasIncomplete = tasks.some((item) => item.done === false);
console.log(hasIncomplete);

//Comapring some and every
////Example:Age checking
let ages2 = [20, 25, 18, 30, 22];
let allAdults1 = ages2.every((age) => age >= 18);
console.log(allAdults1);
let someAdults = ages2.some((age) => age >= 18);
console.log(someAdults);
////Example:With one failing case  
let ages3 = [20, 25, 15, 30, 22];
let allAdults2 = ages3.every((age) => age >= 18);
console.log(allAdults2);
let someAdults1 = ages.some((age) => age >= 18);
console.log(someAdults1);
////Example:Number check
let numbers8 = [2, 4, 6, 8, 10];
let allEven = numbers8.every((num) => num % 2 === 0);
console.log(allEven);
let someEven = numbers8.some((num) => num % 2 === 0);
console.log(someEven);
////Example: Empty cart scenario
let prices3 = [150, 200, 300];
// every - ALL must be affordable
let allAffordable = prices3.every((price) => price <= 100);
console.log(allAffordable);
let someAffordable = prices3.some((price) => price <= 100);
console.log(someAffordable);

//Practice problems
////Problem 1(forEach)
let cities = ["Paris", "Tokyo", "Dubai", "London", "New York"];

cities.forEach(city => {
  console.log(`I want to visit ${city}`);
});
////Problem 2(map)
let numbers9 = [10, 20, 30, 40, 50];

let increased = numbers9.map(num => num + 100);

console.log(increased);
////Problem 3(filter)
let nums = Array.from({ length: 20 }, (_, i) => i + 1);
let divisibleBy3 = nums.filter(num => num % 3 === 0);
console.log(divisibleBy3);
////Problem 4(map + objects)
let students2 = [
  { name: "Aman", marks: 92 },
  { name: "Riya", marks: 78 },
  { name: "Kunal", marks: 64 },
  { name: "Neha", marks: 45 }
];
let gradedStudents = students2.map(student => {
  let grade =
    student.marks >= 90 ? "A" :
      student.marks >= 75 ? "B" :
        student.marks >= 50 ? "C" : "F";

  return { ...student, grade };
});
console.log(gradedStudents);
////Problem 5(filter + objects)
let products2 = [
  { name: "Headphones", price: 1500 },
  { name: "Mouse", price: 400 },
  { name: "Keyboard", price: 900 },
  { name: "Monitor", price: 2500 }
];
let filteredProducts = products2.filter(
  product => product.price >= 500 && product.price <= 2000
);
console.log(filteredProducts);
//Problem 6(every)
let nums1 = [12, 15, 20, 18, 25];
let allGreaterThan10 = nums1.every(num => num > 10);
console.log(allGreaterThan10);
//Problem 7(some)
let words1 = ["apple", "banana", "pizza", "grape"];
let hasZ = words1.some(word => word.includes("z"));
console.log(hasZ);
//Problem 8(combining methods)
let nums2 = [1, 2, 3, 4, 5, 6, 7, 8];
let result = nums2
  .filter(num => num % 2 === 0)
  .map(num => num * num);
console.log(result);
