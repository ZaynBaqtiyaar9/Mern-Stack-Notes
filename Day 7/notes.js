//Functions
function sayHello() {
  console.log("Hello,World!");
}//function defination
sayHello();//function calling
////Simple greeting function
function greet() {
  console.log("Welcome to JavaScirpt");
}
greet();
greet();
////Display message
function showMessage() {
  console.log("Learning function is fun!");
}
showMessage();
////Multiple actions in one function
function introduction() {
  console.log("My name is JavaScript");
  console.log("I was created in 1995");
  console.log("i run in browsers");
}
introduction();

//Functions with Arguments
////Personalized greeting
function greetUser(name) {
  console.log("Hello," + name + "!");
}
greetUser("Alice");
greetUser("Bob");
greetUser("Charlie");
////Calculate sum of two numbers
function addNumber(a, b) {
  let sum = a + b;
  console.log("Sum is: ", sum);
}
addNumber(5, 3);
addNumber(10, 20);
////Calculate average of 3 numbers
function calcAverage(a, b, c) {
  let avg = (a + b + c) / 2;
  console.log("Average Of 3 Numbers are: ", avg);
}
calcAverage(10, 20, 30);
calcAverage(85, 90, 95);
////Create personalized message
function createMessage(name, age) {
  console.log(name + "is" + age + "years old");
}
createMessage("Sarah", 25);
createMessage("Tom", 30);
////Calculate rectangle area
function calculateArea(length, width) {
  let area = length * width;
  console.log("Area is: ", area);
}
calculateArea(5, 10);
calculateArea(7, 3);

//The return keyword
////Return sum of two numbers
function sum(a, b) {
  return a + b;
}
let result = sum(10, 5);
console.log(result);
let total = sum(100, 200);
console.log(total);
////Return product of 2 numbers
function multiply(x, y) {
  return x * y;
}
let answer = multiply(4, 5);
console.log(answer);
console.log(multiply(3, 7));
////Code after return never runs
function test() {
  return 10;
  console.log("This will never print");
  return 20;
}
let value = test();
console.log(value);
////using return value in calculation
function getPrice() {
  return 50;
}
let price = getPrice();
let tax = price * 0.1;
let total1 = price + tax;
console.log(total1);
////Return string
function getGreeting(name) {
  return "Hello, " + name;
}
let message = getGreeting("Alice");
console.log(message);
Console.log(getGreeting("Bob"));

//Scope
///Function Scope
////BAsic function scope
function showScore() {
  let score = 100;
  console.log(score);//work
}
showScore();
console.log(score);//doesn't work
////Each function has its own scope
function func1() {
  let x = 10;
  console.log(x);
}
function func2() {
  let x = 20;
  console.log(x);
}
func1();
func2();

///Block Scope
////Block scope with if statement
if (true) {
  let temp = 42;
  console.log(temp);//work
}
console.log(temp);//doesn't work
////Block scope with curly braces
{
  let secret = "Hidden";
  console.log(secret);//work
}
console.log(secret);//doesn't work

///Lexical Scope
////Inner function accesssing outer variable
function outer() {
  let x = 5;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();
////Multiple level of nesting
function level1() {
  let a = 10;
  function level2() {
    let b = 20;
    function level3() {
      console.log(a);
      console.log(b);
    }
    level3();
  }
  level2();
}
level1();
////outer cannot accesss inner variable
function outer() {
  function inner() {
    let secret = "Hidden";
  }
  inner();
  console.log(secret);
}
outer();
////Using outer parameter in innner function
function greet(name) {
  function createMesssage() {
    return "Hello, " + name;
  }
  console.log(createMessage());
}
greet("Alice");

//Function Expression
////Basic function expression
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(4, 5));
console.log(multiply(10, 3));
////FUnction expression with greeting
const sayHi = function (name) {
  console.log("Hi, " + name + "!");
};
sayHi("Tom");
sayHi("Sarah");
////Arrow function(modern syntax)
const square = (num) => {
  return num * num;
};
console.log(square(5));
console.log(square(10));
////Stroing different function
const add = function (a, b) {
  return a + b;
};
const subtract = function (a, b) {
  return a - b;
};
console.log(add(10, 5));
console.log(subtract(10, 5));

//Higher-Order Function
////Function accepting another function
function repeatTask(func, n) {
  for (let i = 0; i < n; i++) {
    func();
  }
}
const alertUser = () => {
  console.log("Alert!");
};
repeatTask(alertUser, 3);
////Apply discount to price
function applyDiscount(price, discountFunc) {
  return discountFunc(price);
}
const tenPercent = (price) => price * 0.9;
const twentyPercent = (price) => price * 0.8;
console.log(applyDiscount(100, tenPercent));
console.log(100, twentyPercent);
////Execute different operation
function calculate(a, b, operation) {
  return operation(a, b);
}
const add1 = (x, y) => x + y;
const multiply = (x, y) => x * y;
console.log(calculate(5, 3, add));
console.log(calculate(5, 3, multiply));
////Process array elements
function processArray(arr, processor) {
  for (let i = 0; i < arr.length; i++) {
    processor(arr[i]);
  }
}
const printDouble = (num) => {
  console.log(num * 2);
};
processArray([1, 2, 3], printDouble);

//Methods
const car = {
  brand: "Tesla",
  start: function () {
    console.log("Engine on");
  },
  stop: function () {
    console.log("Enginr Off");
  }
};
car.start();
car.stop();
////Calculator object
const calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};
console.log(calculator.add(10, 5));
console.log(calculator.multiply(4, 7));
////Person object with methods
const person = {
  name: "Alice",
  greet() {
    console.log("Hello,I am " + this.name);
  },
  sayAge(age) {
    console.log("I am " + age + "years old");
  }
};
person.greet();
person.sayAge(25);
////Bank account object
const account = {
  balance: 1000,
  deposit(amount) {
    this.balance = this.balance + amount;
    console.log("New balance:" + this.balance);
  },
  withdraw(amount) {
    this.balance = this.balance - amount;
    console.log("New balance:" + this.balance);
  }
};
account.deposit(500);
account.withdraw(200);
////String formatter object
const formatter = {
  toUpper(str) {
    return str.toUpperCase();
  },
  toLowerCase(str) {
    return str.toLowerCase();
  },
  trim(str) {
    return str.trim();
  }
};
console.log(formatter.toUpper("hello"));
console.log(formatter.toLower("WORLD"));
console.log(formatter.trim(" spaces "));
////Counter object
const counter = {
  count: 0,
  increment() {
    this.count++;
    console.log("Count:" + this.count);
  },
  reset() {
    this.count = 0;
    console.log("Counter reset");
  }
};
counter.increment();
counter.increment();
counter.reset();
