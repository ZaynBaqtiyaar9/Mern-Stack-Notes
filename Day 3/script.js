//Answer1
let num = -5;
if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else if (num == 0) {
  console.log("Zero");
}

//Answer2
let age = 17;
if (age >= 18) {
  console.log("Eligible for license");
} else {
  console.log("Not Eligible for license");
}

//Answer3
let marks = 85;
if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 80 && marks <= 89) {
  console.log("Grade: B");
} else if (marks >= 70 && marks <= 79) {
  console.log("Grade: C");
} else if (marks >= 60 && marks <= 69) {
  console.log("Grade: D");
} else if (marks < 60) {
  console.log("Grade: F")
}

//Answer 4
let username = "admin";
let password = "12345";
if (username == "admin" && password == "12345") {
  console.log("Login successfully");
}

//Answer5
let day = "Monday";
let isSaturday = false;
let isSunday = false;
if (isSaturday || isSunday) {
  console.log("Weekend");
} else {
  console.log("Weekday");
}

//Answer6
let age1 = 25;
if (age1 < 12) {
  console.log("Ticket price:$5");
} else if (age1 >= 12 && age1 < 60) {
  console.log("Ticket price:$8");
} else if (age1 >= 60) {
  console.log("Ticket price:$6");
}

//Answer7
let orderTotal = 40;
let isPreminum = true;
if (orderTotal > 50 || isPreminum) {
  console.log("Free Shipping");
}

//Answer8
let mark = 75;
if (mark >= 33) {
  if (mark >= 80) {
    console.log("Pass with distinction")
  } else {
    console.log("Pass");
  }
} else if (mark < 33) {
  console.log("Fail");
}

//Answer9
let temperature = 25;
let isRaining = false;
if (temperature > 30) {
  console.log("Hot day");
}
else if (temperature >= 20 && temperature <= 30) {
  if (isRaining === "yes") {
    console.log("Pleasent but rainy");
  } else {
    console.log("Perfect weather");
  }
} else {
  console.log("Cold day");
}

//Answer10
let dayNum = 3;
switch (dayNum) {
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
  case 6:
    console.log("Saturday");
    break;
  default:
    console.log("Sunday");
}

//Answer11
let signal = "yellow";
switch (signal) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Slow down");
    break;
  case "green":
    console.log("GO");
    break;
  default:
    console.log("Invalid signal");
}

//Answer12
let month = 7;
switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Winter");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Spring");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Summer");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Fall");
    break;
  default:
    console.log("Invalid month");
}

//Answer13
let username1 = "";
if (username1) {
  console.log("Welcome " + username1);
} else {
  console.log("Please enter a username")
}

//Answer14
let score = 0;
if (score) {
  console.log(score);
} else {
  console.log("No score yet");
}

//Answer15
let age2 = 20;
let isCitizen = true;
let hasVoted = false;
if (age >= 18 && isCitizen && hasVoted) {
  console.log("You can vote");
} else {
  console.log("You cannot vote");
}

//Answer16
let total = 120;
let isPreminumm = false;
let discount = 0;
if (isPreminumm) {
  discount = 0.20;
} else if (total > 100) {
  discount = 0.15;
} else if (total > 50) {
  discount = 0.10;
} else {
  discount = 0;
}
let finalAmount = total - (total * discount);
console.log("Final amount:", finalAmount);

//Answer17
let numA = 15;
if (numA % 3 == 0 && numA % 5 == 0) {
  console.log("FizzBuzz");
} else if (numA % 3 == 0) {
  console.log("Fizz");
} else if (numA % 5 == 0) {
  console.log("Buzz");
} else {
  console.log(numA);
}

//Answer18
let ageA = Number(prompt("Enter age"));
if (ageA >= 18) {
  alert("User can vote");
} else {
  alert("User cannot vote");
}

//Answer19
let Num1 = Number(prompt("Enter first number:"));
let Num2 = Number(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /):");

switch (operation) {
  case "+":
    alert(`Num1 + Num2 = ${Num1 + Num2}`);
    break;

  case "-":
    alert(`Num1 - Num2 = ${Num1 - Num2}`);
    break;

  case "*":
    alert(`Num1 * Num2 = ${Num1 * Num2}`);
    break;

  case "/":
    alert(`Num1 / Num2 = ${Num1 / Num2}`);
    break;

  default:
    alert("Invalid operation");
}

//Answer20
let secretNumber = 7;
let guess = Number(prompt("Guess the number:"));
if (guess == 7) {
  alert("Congratulation!");
} else if (guess > 7) {
  alert("Too high!");
} else if (guess < 7) {
  alert("Too low!");
}

//Answer21
let str = "Amazing";
if (str[0] == 'A' || str[0] == 'a' && str.length > 5) {
  console.log("Golden String");
} else {
  console.log("Not a golden string");
}

//Answer22
let num1 = 45;
let num2 = 67;
let num3 = 52;
if (num1 > num2 && num1 > num3) {
  console.log("Largest: ", num1);
} else if (num2 > num3 && num2 > num1) {
  console.log("Largest: ", num2);
} else {
  console.log("Largest: ", num3);
}

//Answer23
let quarter = 2;
switch (quarter) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June");
    break;
  case 3:
    console.log("July, August, September"
    );
    break;
  case 4:
    console.log("October, November, December");
    break;
}

//Answer24
let NUMBER = Number(prompt("Enter a number:"));
if (NUMBER % 10 == 0) {
  console.log("Good");
} else {
  console.log("Bad");
}

//Answer25
let NUM = 14;
if (NUM % 7 == 0 && NUM % 2 == 0) {
  console.log("Special Number");
} else if (NUM % 7 == 0 && NUM % 2 != 0) {
  console.log("Lucky Number");
} else {
  console.log("Regular Number");
}