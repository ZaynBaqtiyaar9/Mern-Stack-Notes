//Object Literals & Math Object
////Example:Simple student object
let student = {
  name: "Alice",
  age: 20,
  grade: "A"
};
////Example:Product object
let product = {
  title: "Loptop",
  price: 45000,
  inStock: true
};
////Example:Geographic location
let location = {
  latitude: "28.7041° N",
  longitude: "77.1025° E",
  city: "Delhi"
};
// Example: Book object
let book = {
  title: "JavaScript Guide",
  author: "John Doe",
  pages: 350,
  published: 2024
};
//Example:Socail media post
let post = {
  username: "code_dev",
  content: "Learning JavaScript",
  likes: 150,
  comments: 2.3
};

//2. Accessing Object Properties
////Example:Using dot notation
let student1 = { name: "Alex", age: 21, city: "Seattle" };
console.log(student1.name);
console.log(student1.age);
////Example:Using bracket notation
console.log(student["city"]);
console.log(student["name"]);
////Example:When to use bracket notation
let person = { "first name": "John", "last name": Doe };
console.log(person["first name"]);
////Example:Using variables with bracket notation
let key = "age";
console.log(student[key]);
////Example:Mixed access
let car = { brand: "Toyota", model: "Camry", year: 2024 };
console.log(car.brand);
console.log(car["model"]);

//Modifying Objects (Add, Update, Delete)
////Example:Updating exsisting properties
let student2 = { name: "Alex", age: 21, city: "Seattle" };
student2.age = 22;
student2.city = "Boston";
console.log(student2);
////Example:Adding new properties
student3.grade = "A+";
student3.major = "Computer Science";
console.log(student3);
////Example:Deleting properties
delete student4.city;
console.log(student4);
/////Example:Using bracket notation for modifactions
let car1 = { brand: "Hondo" };
car1["model"] = "Civic";
car1["year"] = 2024;
console.log(car1);

//Nested Objects (Object of Objects)
////Example:Basic nested objects
let userDatabase = {
  user1: { name: "Alice", grade: "A+", city: "Austin" },
  user2: { name: "Bob", grade: "B", city: "Denver" }
};
console.log(userDatabase.user1.name);
console.log(userDatabase.user2.grade);
////Example:Company departments
let compnay = {
  engineering: { employees: 50, manager: "John" },
  sales: { employees: 30, manager: "Sarah" },
  hr: { employees: 10, manager: "Mike" }
};
console.log(compnay.enhineering.employees);
console.log(compnay.sales.manager);
////Example: Student records with subjects
let students = {
  student1: { name: "Emma", math: 85, science: 90 },
  student2: { name: "Oliver", math: 78, science: 88 }
};
console.log(students.student1.math);
console.log(students.student2.science);
////Example: Product inventory by category
let inventory = {
  electronics: { laptops: 25, phones: 50 },
  clothing: { shirts: 100, pants: 75 }
};
console.log(inventory.electronics.laptops);
console.log(inventory.clothing.shirts);
///Example: Accessing and modifying nested values
let school = {
  classA: { students: 30, teacher: "Ms. Smith" },
  classB: { students: 28, teacher: "Mr. Brown" }
};
school.classA.students = 32;
school.classB.teacher = "Ms. Johnson";
console.log(school.classA.students);
console.log(school.classB.teacher);

// Array of Objects
////Example:LIst of sudents
nts = [
  { name: "Alice", age: 20, grade: "A" },
  { name: "Bob", age: 21, grade: "B" },
  { name: "Charlie", age: 19, grade: "A+" }
];
console.log(students[0].name);
console.log(students[1].grade);
console.log(students.length);
////Example:Product catalog
let product1 = [
  { id: 101, name: "Laptop", price: 45000 },
  { id: 102, name: "Mouse", price: 500 },
  { id: 103, name: "Keyboard", price: 1500 }
];
console.log(product[0].name);
console.log(productp[2].price);
////Example:SOcail media post
let posts = [
  { username: "user1", content: "Hello World!", likes: 50 },
  { username: "user2", content: "JavaScript is fun", likes: 120 },
  { username: "user3", content: "Coding daily", likes: 85 }
];
console.log(posts[1].username);
console.log(posts[0].likes);
////// Example: Course list
let courses = [
  { name: "Math", id: 101, credits: 3 },
  { name: "Physics", id: 102, credits: 4 },
  { name: "Chemistry", id: 103, credits: 3 }
];
console.log(courses[0].credits);
console.log(courses[1].name);
/////Example: Modifying array of objects
let cars = [
  { brand: "Toyota", model: "Camry", year: 2020 },
  { brand: "Honda", model: "Civic", year: 2021 }
];
cars[0].year = 2024;
cars.push({ brand: "Ford", model: "Mustang", year: 2023 });
console.log(cars[0].year);
console.log(cars[2].brand);

// The Math Object - Introduction
////Example:Math constants
console.log(Math.PI);
console.log(Math.E);
///Example:Absolute value
console.log(Math.abs(-42));
console.log(Maths.abs(15));
console.log(Math.abs(-7.5));
////Example: Power (exponentiation)
console.log(Math.pow(2, 3));
console.log(Math.pow(5, 2));
console.log(Math.pow(10, 3));
////Example: Rounding down and up
console.log(Math.floor(4.9));
console.log(Math.floor(4.1));
console.log(Math.ceil(4.1));
console.log(Math.ceil(4.9));
////Example: Using Math.PI for calculations
let radius = 5;
let circumference = 2 * Math.PI * radius;
let area = Math.PI * radius * radius;
console.log(circumference);
console.log(area);

//Math.random() - Generating Random Numbers
////Example: Basic random decimal
console.log(Math.random());
console.log(Math.random());
console.log(Math.random());
////Example: Random decimal scaled to 10
let num = Math.random() * 10;
console.log(num);
////Example: Random decimal scaled to 100
let percentage = Math.random() * 100;
console.log(percentage);
////Example: Multiple random numbers
console.log(Math.random() * 5);
console.log(Math.random() * 20);
console.log(Math.random() * 50);
////Example: Understanding the range
console.log(Math.random());
console.log(Math.random() * 10);
console.log(Math.random() * 100);

//Generating Random Integers
////Example: Random integer from 1 to 10 (step by step)
let step1 = Math.random();
let step2 = step1 * 10;
let step3 = Math.floor(step2);
let step4 = step3 + 1;
console.log(step4);
////Example: Random integer from 1 to 10 (one line)
let random = Math.floor(Math.random() * 10) + 1;
console.log(random);
////Example: Random integer from 1 to 100
let random100 = Math.floor(Math.random() * 100) + 1;
console.log(random100); // 1 to 100
////Example: Random integer from 1 to 6 (dice roll)
let diceRoll = Math.floor(Math.random() * 6) + 1;
console.log(diceRoll);
////Example: Random integer from 1 to 5
let rating = Math.floor(Math.random() * 5) + 1;
console.log(rating);

//Random Number Formula
////Example: Random number from 1 to 10
let num1 = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
console.log(num1);
////Example: Random number from 5 to 10
let num2 = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
console.log(num2);
////Example: Random number from 50 to 100
let num3 = Math.floor(Math.random() * (100 - 50 + 1)) + 50;
console.log(num3);
////Example: Random number from 20 to 30
let num4 = Math.floor(Math.random() * (30 - 20 + 1)) + 20;
console.log(num4);
////Example: Random number from -10 to 10
let num5 = Math.floor(Math.random() * (10 - (-10) + 1)) + (-10);
console.log(num5);

//Practical Random Number Applications
////Example: Random dice roll (1-6)
let dice = Math.floor(Math.random() * 6) + 1;
console.log("You rolled: " + dice);
////Example: Random choice from array
let colors = ["red", "green", "blue", "yellow"];
let randomIndex = Math.floor(Math.random() * colors.length);
console.log("Random color: " + colors[randomIndex]);
////Example: Random quiz question selector
let questions = ["Q1", "Q2", "Q3", "Q4", "Q5"];
let randomQ = Math.floor(Math.random() * questions.length);
console.log("Random question: " + questions[randomQ]);
///Example: Random ID generator (1000-9999)
let id = Math.floor(Math.random() * 9000) + 1000;
console.log("Generated ID: " + id);
////Example: Random percentage (0-100)
let percentage1 = Math.floor(Math.random() * 101);
console.log("Random percentage: " + percentage1 + "%");