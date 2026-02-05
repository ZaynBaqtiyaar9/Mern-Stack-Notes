//This keyword
////Student Object
const Student = {
  name: "Alex",
  eng: 95,
  math: 93,
  phy: 97,
  getAvg() {
    let avg = (this.eng + this.math + this.phy) / 3;
    console.log(`${this.name} got avg marks =${avg}`);
  }
};
Student.getAvg();
////BAnk Account
const account = {
  holder: "Sarah",
  balance: 5000,
  deposit(amount) {
    this.balance += amount;
    console.log(`${this.holder} deposited $${amount}, New balance:$${this.balance}`);
  }
};
account.deposit(500);
////Shopping Cart
// const cart = {
//   items: ["Apple", "Banana"],
//   total: 2,
//   additem(item) {
//     this.item.push(item);
//     this.total = this.item.length;
//     console.log(`Added ${item}, Total items:${this.total}`);
//   }
// };
// cart.additem("Orange");

//Excaption Handling
////HAndling Missing Variables
console.log("Program starts");
try {
  console.log(undefinedVariable);
} catch (err) {
  console.log("Caught an error: VAriable not found");
}
console.log("Program continues");
///Division Error
function divide(a, b) {
  try {
    if (b === 0) {
      throw "Cannot divide by zero!";
    }
    return a / b;
  } catch (err) {
    console.log("Error:", err);
    return null;
  }
}
console.log(divide(10, 2));
console.log(divide(10, 0));
////User Input Validation
function validAge(age) {
  try {
    if (age < 0) {
      throw "Age cannot be negative!";
    }
    if (age > 150) {
      throw "Age seems unrealistic!";
    }
    console.log(`Valid age:${age}`);
  } catch (err) {
    console.log("Validation Error:", err);
  }
}
validAge(25);
validAge(-5);
validAge(200);

//Arrow Function
////Normal function
const sum = function (a, b) {
  return a + b;
};
////Arrow Function
const sum1 = (a, b) => {
  return a + b;
};
////Implicit return
const sum2 = (a, b) => a + b;
////Basic Arrow FUnction
const greet = (name) => {
  return `Hello,${name}!`;
};
console.log(greet("John"));
////Implicit return
const square = (num) => num * num;
console.log(square(5));
console.log(square(10));
////Single Parameter->No Parentheses nedded
const double = num => num * 2;
console.log(double(7));
////Multiply Statements
const calculateTotal = (price, tax) => {
  let total = price + (price * tax);
  return total;
};
console.log(calculateTotal(100, 0.1));
////Arroy Methods with Arrow FUnction
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(num => num * 2);
console.log(doubled);
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens);

//Timing Events
////Simple Delay
console.log("Starting...");
setTimeout(() => {
  console.log("This appers after 3 seconds");
}, 3000);
console.log("Continuing...");
////Delayed Greeting
function greetUser(name) {
  setTimeout(() => {
    console.log(`Welcome back,${name}!`);
  }, 2000);
}
greetUser("Alice");
////Repeating COunter
let count = 0;
let id = setInterval(() => {
  count++;
  console.log(`Count:${count}`);
  if (count === 5) {
    clearInterval(id);
    console.log("Counter stopped!");
  }
}, 1000);
////Clock DIsplay
let seconds = 0;
setInterval(() => {
  seconds++;
  console.log(`Elapsed time:${seconds} seconds`);
}, 1000);
////Stopping an interval
let intervalId = setInterval(() => {
  console.log("Repeating message...");
}, 2000);
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Interval stopped!");
}, 10000);

//this with Arrow Function
const stuent = {
  name: "Alex",
  marks: 95,
  getNAme: function () {
    return this.name;
  },
  getMarks: () => {
    return this.marks;
  }
};
console.log(Student.getName());
console.log(Student.getMarks());
////Arrow FUnction in Callbacks
const user = {
  name: "Sarah",
  greet: function () {
    setTimeout(function () {
      console.log(`Hello ${this.name}`);
    }, 1000);
  }
};
user.greet();
////Solution with Arrow FUnction
const user1 = {
  name: "Sarah",
  greet: function () {
    setTimeout(() => {
      console.log(`Hello ${this.name}`);
    }, 1000);
  }
};
user1.greet();
////Practical Use Case
const counter = {
  count: 0,
  start: function () {
    setInterval(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  }
};
counter.start();
////When NOT to Use Arrow Functions
const calculator = {
  value: 0,
  add: (num) => {
    this.value += num;
  },
  subtract: function (num) {
    this.value -= num;
  }
};

