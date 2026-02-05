//reduce Method
////SUm of all numbers
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total, num) => {
  return total + num;
}, 0);
console.log(sum);
////Prodcut of al numbers
let numbers1 = [2, 3, 4, 5];
let product = numbers1.reduce((result, num) => result * num, 1);
console.log(product);
////Calculate total price
let cart = [
  { item: "Shirt", price: 500 },
  { item: "Shoes", price: 1200 },
  { item: "Hat", price: 300 }
];
let total = cart.reduce((sum, product) => sum + product.price, 0);
console.log(total);
////Count occurrences
let fruits = ["apple", "banana", "apple", "mango", "apple", "banana"];
let count = fruits.reduce((counter, fruit) => {
  counter[fruit] = (counter[fruit] || 0) + 1;
  return counter;
}, {});
console.log(count);
////Flatten nested arrays
let nested = [[1, 2], [3, 4], [5, 6]];
let flat = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat);
////Find longest word
let words = ["hi", "hello", "hey", "goodbye"];
let longest = words.reduce((longest, word) => {
  return word.length > longest.length ? word : longest;
}, "");
console.log(longest);
////Group by category
let items = [
  { name: "Apple", type: "fruit" },
  { name: "Carrot", type: "vegetable" },
  { name: "Banana", type: "fruit" },
  { name: "Potato", type: "vegetable" }
];
let grouped = items.reduce((result, item) => {
  if (!result[item.type]) {
    result[item.type] = [];
  }
  result[item.type].push(item.name);
  return result;
}, {});
console.log(grouped);
////Calculate average
let scores = [85, 90, 78, 92, 88];
let sum1 = scores.reduce((total, score) => total + score, 0);
let average = sum1 / scores.length;
console.log(average);

//Finding MAximum in array
///Reduce
////Find maximum number
let numbers2 = [45, 78, 23, 89, 34, 12];
let max = numbers2.reduce((maximum, num) => {
  return num > maximum ? num : maximum;
});
console.log(max);
////Find maximum with initial value
let numbers3 = [45, 78, 23, 89, 34];
let max1 = numbers3.reduce((maximum, num) => {
  return num > maximum ? num : maximum;
}, numbers[0]);
console.log(max1);
////Find minimum number
let numbers4 = [45, 78, 23, 89, 34, 12];
let min = numbers4.reduce((minimum, num) => {
  return num < minimum ? num : minimum;
});
console.log(min);
////Find highest price
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Monitor", price: 15000 }
];
let maxPrice = products.reduce((max, product) => {
  return product.price > max ? product.price : max;
}, 0);
console.log(maxPrice);
////Find student with highest marks
let students = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Arjun", marks: 78 }
];
let topper = students.reduce((highest, student) => {
  return student.marks > highest.marks ? student : highest;
});
console.log(topper);

//Default Parameters
////Simple greeting
function greet(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
greet("Alice");
greet();
////Calculate with tax
function calculateTotal(price, taxRate = 0.18) {
  return price + (price * taxRate);
}
console.log(calculateTotal(1000));
console.log(calculateTotal(1000, 0.10));
////Multiple defaults
function createUser(name, age = 18, country = "India") {
  return { name, age, country };
}
console.log(createUser("Raj"));
console.log(createUser("Priya", 25));
console.log(createUser("Tom", 30, "USA"));
////Power function
function power(base, exponent = 2) {
  return base ** exponent;
}
console.log(power(5));
console.log(power(5, 3));
console.log(power(2, 4));
////Calculate discount
function applyDiscount(price, discount = 10) {
  return price - (price * discount / 100);
}
console.log(applyDiscount(1000));
console.log(applyDiscount(1000, 20));
////Array slice with defaults
function getElements(arr, start = 0, end = arr.length) {
  return arr.slice(start, end);
}
let numbers6 = [1, 2, 3, 4, 5];
console.log(getElements(numbers6));
console.log(getElements(numbers6, 2));
console.log(getElements(numbers6, 1, 3));
////Using expressions as defaults
function multiply(a, b = a * 2) {
  return a * b;
}
console.log(multiply(5));
console.log(multiply(5, 3));

//Spread Operator
///Spread with Array Literals
////Copy an array
let original = [1, 2, 3, 4];
let copy = [...original];
console.log(copy);
copy.push(5);
console.log(original);
console.log(copy);
////Merge two arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged)
////Add elements while copying
let numbers5 = [2, 3, 4];
let expanded = [1, ...numbers5, 5, 6];
console.log(expanded)
////Combine multiple arrays
let fruits1 = ["apple", "banana"];
let vegetables = ["carrot", "potato"];
let dairy = ["milk", "cheese"];
let groceries = [...fruits1, ...vegetables, ...dairy];
console.log(groceries);
////Spread string into array
let word = "HELLO";
let letters = [...word];
console.log(letters);
////Insert in middle
let start = [1, 2];
let end = [5, 6];
let middle = [3, 4];
let complete = [...start, ...middle, ...end];
console.log(complete);
////ass array elements as function arguments
function sum(a, b, c) {
  return a + b + c;
}
let numbers7 = [1, 2, 3];
console.log(sum(...numbers7));
////Find max in array
let numbers9 = [45, 78, 23, 89, 34];
let max2 = Math.max(...numbers9);
console.log(max2);
///Spread with Object Literals
////Copy an object
let original1 = { name: "John", age: 25 };
let copy1 = { ...original1 };
console.log(copy1);
copy1.age = 30;
console.log(original1);
console.log(copy1);
////Add new properties
let user = { name: "Alice", age: 22 };
let updatedUser = { ...user, city: "Mumbai" };
console.log(updatedUser);
////Override properties
let user1 = {
  name: "Tony Stark",
  email: "tony@stark.com",
  age: 45
};
let updatedUser1 = {
  ...user1,
  email: "ironman@stark.com",
  city: "New York"
};
console.log(updatedUser1);
////Merge multiple objects
let personal = { name: "Rahul", age: 25 };
let contact = { email: "rahul@email.com", phone: "9876543210" };
let address = { city: "Delhi", country: "India" };
let complete1 = { ...personal, ...contact, ...address };
console.log(complete1);
////Update nested object (shallow copy issue)
let user2 = {
  name: "John",
  address: { city: "Mumbai", pin: 400001 }
};
let updated = { ...user2, name: "Johnny" };
console.log(updated);
////Add computed properties
let product2 = { name: "Laptop", price: 50000 };
let withTax = {
  ...product2,
  tax: product2.price * 0.18,
  total: product2.price * 1.18
};
console.log(withTax);

//Rest Operator
//// Collect all arguments
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3));
console.log(sum(5, 10, 15, 20));
console.log(sum(100, 200, 300, 400));
////First and rest
function announce(winner, ...others) {
  console.log(`Winner: ${winner}`);
  console.log(`Runners-up: ${others.join(", ")}`);
}
announce("Alice", "Bob", "Charlie", "David");
////Multiple fixed parameters + rest
function createTeam(captain, viceCaptain, ...players) {
  return {
    captain,
    viceCaptain,
    players
  };
}
let team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
console.log(team);
////Calculate average
function average(...numbers) {
  let sum = numbers.reduce((total, num) => total + num, 0);
  return sum / numbers.length;
}
console.log(average(10, 20, 30));
console.log(average(85, 90, 78, 92));
////Filter and collect
function getEvens(...numbers) {
  return numbers.filter(num => num % 2 === 0);
}
console.log(getEvens(1, 2, 3, 4, 5, 6, 7, 8));
//// Multiply all by a factor
function multiplyAll(factor, ...numbers) {
  return numbers.map(num => num * factor);
}
console.log(multiplyAll(2, 1, 2, 3, 4));
console.log(multiplyAll(10, 5, 6, 7));
////Combine first, last, and middle
function describePodium(first, second, ...others) {
  console.log(`Gold: ${first}`);
  console.log(`Silver: ${second}`);
  console.log(`Others: ${others.join(", ")}`);
}
describePodium("India", "Australia", "England", "Pakistan", "South Africa");

//Array Destructuring
//// Basic destructuring
let colors = ["Red", "Green", "Blue"];
let [first, second, third] = colors;
console.log(first);
console.log(second);
console.log(third);
////Partial destructuring
let numberss = [1, 2, 3, 4, 5];
let [first1, second1] = numberss;
console.log(first1);
console.log(second1);
////Skip elements
let numbers8 = [10, 20, 30, 40, 50];
let [first2, , third2, , fifth] = numbers;
console.log(first2);
console.log(third2);
console.log(fifth);
////Swap variables
let a = 5;
let b = 10;
[a, b] = [b, a];
console.log(a);
console.log(b);
///With default values
let [a1 = 1, b1 = 2, c = 3] = [10, 20];
console.log(a1);
console.log(b1);
console.log(c);
////Rest in destructuring
let numbeers = [1, 2, 3, 4, 5];
let [first3, second3, ...rest] = numbeers;
console.log(first3);
console.log(second3);
console.log(rest);
////Nested array destructuring
let data = [1, [2, 3], 4];
let [a2, [b2, c2], d] = data;
console.log(a2);
console.log(b2);
console.log(c2);
console.log(d2);
////Function return destructuring
function getScores() {
  return [95, 87, 92];
}
let [highest, middle1, lowest] = getScores();
console.log(highest); // 95
console.log(middle1); // 87
console.log(lowest); // 92

//Object Destructuring
////Basic object destructuring
let student = {
  name: "Rahul",
  age: 20,
  grade: "A"
};
let { name, age, grade } = student;
console.log(name);
console.log(age);
console.log(grade);
//// Order doesn't matter
let user3 = { name: "Alice", age: 25, city: "Mumbai" };
let { city, name1, age1 } = user; // Different order
console.log(name1);
console.log(age1);
console.log(city);
////Renaming variables
user = {
  username: "karan123",
  email: "karan@email.com"
};
let { username: id, email: mail } = user;
console.log(id);
console.log(mail)
//// Default values
let settings = { theme: "dark" };
let { theme, language = "English", notifications = true } = settings;
console.log(theme);
console.log(language);
console.log(notifications);
//// Renaming + Default values
let product3 = { name: "Laptop", price: 50000 };
let { name: productName, price, discount = 0 } = product3;
console.log(productName);
console.log(price);
console.log(discount);
//// Nested object destructuring
let person = {
  name: "John",
  address: {
    city: "Mumbai",
    pin: 400001,
    country: "India"
  }
};
let { name2, address: { city2, pin } } = person;
console.log(name2);
console.log(city2);
console.log(pin);
////Function parameter destructuring
function displayUser({ name, age, city = "Unknown" }) {
  console.log(`${name} is ${age} years old and lives in ${city}`);
}
displayUser({ name: "Priya", age: 22, city: "Delhi" });
displayUser({ name: "Tom", age: 25 });
////Rest with object destructuring
let user4 = {
  name: "Alice",
  age: 25,
  email: "alice@email.com",
  phone: "9876543210",
  city: "Mumbai"
};
let { name4, age4, ...otherDetails } = user4;
console.log(name4);
console.log(age4);
console.log(otherDetails);
////Destructuring in loops
let studentss = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Arjun", marks: 78 }
];
studentss.forEach(({ name, marks }) => {
  console.log(`${name} scored ${marks}`);
});
////API response destructuring
let apiResponse = {
  status: "success",
  data: {
    user: "john_doe",
    posts: 150,
    followers: 1200
  },
  timestamp: "2024-01-15"
};
let {
  statuss,
  data: { user5, followers },
  timestamp
} = apiResponse;
console.log(statuss);
console.log(user5);
console.log(followers);
console.log(timestamp);

//Practice problems
///Problem 1 (reduce)
let numberrs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let evenSum = numberrs.reduce((sum, num) => {
  return num % 2 === 0 ? sum + num : sum;
}, 0);

console.log(evenSum); // 30

///Problem 2 (reduce - max)
let products5 = [
  { name: "Laptop", price: 60000 },
  { name: "Phone", price: 30000 },
  { name: "Tablet", price: 20000 }
];

let expensiveProduct = products5.reduce((max, product) =>
  product.price > max.price ? product : max
);

console.log(expensiveProduct);

///Problem 3 (Default Parameters)
function calculateArea(length, width = length) {
  return length * width;
}

console.log(calculateArea(5, 10)); // 50
console.log(calculateArea(5));     // 25

///Problem 4 (Spread - Arrays)
let fruits4 = ["Apple", "Banana"];
let vegetables4 = ["Carrot", "Potato"];
let dairy4 = ["Milk", "Cheese"];

let groceries4 = [...fruits4, ...vegetables4, ...dairy4];

console.log(groceries4);

///Problem 5 (Spread - Objects)
let user6 = {
  name: "John",
  email: "john@example.com"
};

let fullProfile = {
  ...user6,
  age: 25,
  city: "Mumbai",
  country: "India"
};

console.log(fullProfile);

///Problem 6 (Rest)
function findMax(...numbers) {
  return numbers.reduce((max, num) => num > max ? num : max);
}

console.log(findMax(10, 45, 32, 78, 21));

///Problem 7 (Array Destructuring)
let colors7 = ["Red", "Blue", "Green", "Yellow", "Purple"];

let [first7, , third7, , last] = colors;

console.log(first7);
console.log(third7);
console.log(last);

///Problem 8 (Object Destructuring)
let book = {
  title: "Atomic Habits",
  author: "James Clear",
  year: 2018,
  pages: 320
};

let { title, author: writtenBy } = book;

console.log(title);
console.log(writtenBy);

///Problem 9 (Combining Concepts)
let students5 = [
  { name: "Aman" },
  { name: "Riya" },
  { name: "Kunal" },
  { name: "Neha" }
];

let names = students5.map(student => student.name);

let [firstt, secondd, thirdd] = names;

console.log(firstt, secondd, thirdd);

///Problem 10 (Advanced)
function printStudent({ name, marks, email = "Not Given" }) {
  console.log(`Name: ${name}`);
  console.log(`Marks: ${marks}`);
  console.log(`Email: ${email}`);
}

printStudent({
  name: "Rahul",
  marks: 85
});






