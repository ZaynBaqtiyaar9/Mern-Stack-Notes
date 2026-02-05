//Answer1
function printPattern() {
  let str = " ";
  for (let i = 1; i <= 4; i++) {
    str += "* ";
    console.log(str);
  }
};
printPattern();

//Answer2
function studentinfo() {
  console.log("Name:John Doe");
  console.log("Age:20");
  console.log("Course:JavaScript");

};
studentinfo();

//Answer3
function multiplyThree(a, b, c) {
  let multiply = a * b * c;
  console.log("Product of 3 numbers:", multiply);
}
multiplyThree(2, 3, 4);

//Answer4
function isEligibleToVote(name, age) {
  if (age > 18) {
    console.log(`${name} is Eligible to vote`);
  } else {
    console.log(`${name} is Not Eligible to vote`);
  }
}
isEligibleToVote("Alice", 20);
isEligibleToVote("Bob", 16);

//Answer5
function findLargest(a, b) {
  if (a > b) {
    return a
  } else {
    return b
  }
};
let max = findLargest(10, 15);
console.log(max);

//Answer6
function calculateDiscount(price, discount) {
  return price - (price * discount / 100);
};
let finalPrice = calculateDiscount(100, 20);
console.log(finalPrice);
let salePrice = calculateDiscount(500, 10);
console.log(salePrice);

//Answer7
let x = 10;
function test() {
  let x = 20;
  console.log(x);//here it will take its own value declare in function even though value is declare in global
}
test();
console.log(x);//here it will take global value

//Answer8
function calculate() {
  let result = 100;
}
let result = 100;

calculate();
console.log(result);//result is declared inside the function and called outside so it will give error result undefined.To print we have to declare it globally

//Answer9
function outer() {
  let message = "Hello";
  function inner() {
    console.log(message);
  }
  inner();
};
outer();

//Answer10
// function parent() {
//   let a = 10;
//   function child() {
//     let b = 20;
//     console.log(a + b);
//   }
//   child();
//   console.log(b);
// }
// parent();

//Answer11
const divide = function (a, b) {
  return a / b;
};
console.log(divide(4, 5));

//Answer12
const celsiusToFahrenheit = function (celcuis) {
  return (celcuis * 9 / 5) + 32;
};
console.log(celsiusToFahrenheit(45));

//Answer13
function executeOperation(a, b, operation) {
  return operation(a, b);
};
const add = function (a, b) {
  return a + b;
};
const multiply = function (a, b) {
  return a * b;
};
console.log(executeOperation(5, 3, add));
console.log(executeOperation(5, 3, multiply));

//Answer14
function repeat(func, n) {
  for (let i = 0; i < n; i++) {
    func();
  }
}
const sayHello = function () {
  console.log("Hello");
};
repeat(sayHello, 4);

//Answer15
const student = {
  name: "Alice",
  marks: [85, 90, 78, 92],
  getAverage() {
    const total = this.marks[0] + this.marks[1] + this.marks[2] + this.marks[3];
    return total / 4;
  }
};
console.log(student.getAverage());

//Answer16
const rectangle = {
  length: 10,
  width: 5,
  getArea() {
    return this.length * this.width;
  },
  getParameter() {
    return 2 * (this.length + this.width);
  },
}
console.log(rectangle.getArea());
console.log(rectangle.getParameter());