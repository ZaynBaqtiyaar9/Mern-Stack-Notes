//Answer 1//
// a) firstName:valid(it uses camelCase)
// b) 2ndPlace:Invalid(it is starting with digit)
// c) user_email:Valid(usind snake case)
// d) total-price:Invalid(using hyphen instead of underscore)
// e) $amount:Valid(can start with dollar sign)
// f) my variable:Invalid(can't use space)
// g) _privateData:Valid(can start with underscore)
// h) let:Invalid(can't use reserved keywords)

//Answer2//
// let userName = "Alice";
// let firstPrice = 1000;
// let total_Cost = 250;
// let userAge = 25;
// console.log(userName, firstPrice, total_Cost, userAge);

//Answer3//
let emailId = "john@example.com";
let isLoggedIn = true;
let maxAttempt = 3;
let finalGrade = 8.5;
let $productPrice = 99.99;
console.log(emailId, isLoggedIn, maxAttempt, finalGrade, $productPrice);

//Answer4//
let isRaining = false;
let age = 20;
let isUserAdult = age >= 18;
let isPasswordMatch = false;
console.log(isRaining, isUserAdult, isPasswordMatch);

//Answer5//
// 1.number
// 2.string
// 3.boolean

let x = 10;
console.log(typeof x);
let y = "Hello";
console.log(typeof y);
let z = true;
console.log(typeof z);

//Answer6//
// 1.J
// 2.S
// 3.t
// 4.9

let language = "JavaScript";
console.log(language[0]);
console.log(language[4]);
console.log(language[language.length - 1]);
console.log(language.length);

//Answer7//
let message1 = "Hi";
let message2 = 'It\'s a sunny day';
let message3 = "Hello!";
console.log(message1);
console.log(message2);
console.log("He said " + message3);

//Answer8//
let firstName = "john";
let lastName = "Doe";
console.log(firstName + lastName);
let greeting = "Hello!";
console.log(greeting + firstName + lastName);
let age1 = 25;
console.log(firstName + " is " + age1 + " years old");

//Answer9//
let name1 = "Alice";
let score = 95;
let message = `Student ${name1} scored ${score} points`;
console.log(message);
let product = "Laptop";
let price = 999;
let quantity = 2;
let total = price * quantity;
let receipt = `Item ${product} Quantity ${quantity} Total $" ${total}`;
console.log(receipt);

//Answer10
let cityName = "Paris";
let temperature = 25;
let weather = `weahther in ${cityName} is ${temperature}`;
console.log(weather);
let hourOfDay = 14;
let userName = "Bob";
let greetingg = `Good afternoon,${userName}! it's ${hourOfDay}:00,`;
console.log(greetingg);

//Answer11
let score1;
console.log(score1); // Output:undefined
let winner = null;
console.log(winner); // Output: null
let user = { name: "Alice" };
console.log(user.age); // Output:undefined

//ANswer12
console.log(10 > 5); // true
console.log(3 < 2); // false
console.log(5 >= 5); // true
console.log(8 <= 10); // true
console.log(7 != 7); // false
console.log(15 > 20); // fasle

//Answer13
let agee = 18;
// Write a comparison that returns true (age is greater than or equal to 18)
console.log(agee >= 18) // true
let temperaturee = 30;
// Write a comparison that returns true (temperature is greater than 25)
console.log(temperaturee > 25) // true
let scoree = 75;
// Write a comparison that returns false (score is less than 60)
console.log(scoree < 60) // false

//Answer14
console.log(5 == 5); // true
console.log(5 === 5); // true
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(true == 1); // true
console.log(true === 1); //false
console.log(0 == false); // true
console.log(0 === false); //false 

//Answer15
let userInput = "10";
if (userInput === 10) {
  console.log("Input is 10");
}

//Answer16
console.log('a' > 'A'); // true
console.log('b' < 'c'); //true
console.log('apple' < 'banana'); //true 
console.log('Z' < 'a'); // true
console.log("10" < "2"); // true

//Answer17
let str1 = "Hello";
let str2 = "HELLO";
let isEqual = str1.toLowerCase() === str2.toLowerCase();
console.log(isEqual); // true

//ANswer18
let userNamee = "Sarah";
let hour = 9; // 9 AM
let greetinng = `"Good morning,${userNamee}! it's ${hour}AM`;
console.log(greetinng);

//Answer19
let userAge = 16;
let minimumAge = 18;
let isOldEnough = userAge >= minimumAge;
console.log(isOldEnough); //false

//Answer20
let email = "alice@example.com";
let firstChar = email[0];
let isValid = firstChar >= 'a' && firstChar <= 'z';
console.log(isValid);

//Answer21
let productName = "Wireless Mouse";
let productPrice = 29.99;
let inStock = true;
let description = `Product ${productName} Price${productPrice}  ${inStock}`;
console.log(description);

//Answer22
let firstNamee = "John";
let middleName = "Robert";
let lastNamee = "Smith";
let initials = firstNamee[0] + "." + middleName[0] + "." + lastNamee[0] + ".";
console.log(initials);

//ANswer23
// Code with errors:
let place1st = "Gold";
let userNaame = "Alice";
let total_cost = 100;
if (age = 18) {
  console.log("You can vote");
}
let messagee = `'It's a beautiful day'`;

//ANswer24
let userrInput = "25";
if (Number(userInput) === 25) {
  console.log("Input is correct");
} else {
  console.log("Input is incorrect");
}//type conversion(Number->string)

//Answer25
let password = "Pass123";
let isLongEnough = password.length >= 6;
let startsWithUppercase = password[0] >= 'A' && password[0] <= 'Z';
let endsWithNumber = password[password.length - 1] >= '0' && password[password.length - 1] <= '9';
console.log("Password is long enough:", isLongEnough);
console.log("Starts with uppercase:", startsWithUppercase);
console.log("Ends with number:", endsWithNumber);