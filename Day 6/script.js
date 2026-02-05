//Answer1
let car = {
  brand: "Tesla",
  model: "Model3",
  year: 2024,
  color: "white"
};
console.log(car.brand);
console.log(car.year);

//Answer2
let movie = {
  title: "Inception",
  director: "Chirstopher Nolan",
  year: 2010,
  rating: 8.8
};
console.log(movie["director"]);
console.log(movie.rating);

//Answer3
let student = {
  name: "John",
  age: 20,
  grade: "B"
};
student.grade = "A";
student.cities = "Mumbai";
delete student.age;
console.log(student);

//Answer4
let product = {
  name: "Laptop",
  price: 50000
};
product.price = 45000;
product.brand = "Dell";
product.inStock = true;
console.log(product);

//Answer5
let classroom = {
  teacher: { name: "Ms. Smith", subject: "Math" },
  student1: { name: "Alice", grade: "A" },
  student2: { name: "Bob", grade: "B+" }
};
console.log(classroom.teacher.name);
console.log(classroom.student1.grade);
console.log(classroom.student2.name);

//ANswer6
let company = {
  engineering: { employees: 40, manager: "John" },
  sales: { employees: 25, manager: "Sarah" }
};
console.log(company.engineering.employees);
console.log(company.sales.manager);
company.engineering.employees = 45;
console.log(company);

//Answer7
let students = [
  { name: "Emma", age: 20, grade: "A" },
  { name: "Liam", age: 21, grade: "B" },
  { name: "Olivia", age: 19, grade: "A+" }
];
console.log(students[0].name);
console.log(students[2].grade);
console.log(students.length);

//Answer8
let product1 = [
  { id: 101, name: "Phone", price: 3000 },
  { id: 102, name: "Laptop", price: 55000 },
  { id: 103, name: "Tablet", price: 20000 }
];
console.log(product1[1].name);
console.log(product1[0].price);
product1.push({ id: 104, name: "SmartWatch", price: 15000 });
console.log(product1.length);
//Answer9
let posts = [
  { username: "tech_guru", content: "Learning JavaScript!", likes: 150 },
  { username: "coe_ninja", content: "Arrays are awesome", likes: 200 }
];
console.log(posts[0]);
console.log(posts[1].likes);
posts.push({ username: "tech_guru", content: "Learning JavaScript!", likes: 175 }),
  console.log(posts);

//Answer10
let courses = [
  { name: "JavaScript", duration: 40, instructor: "John" },
  { name: "Python", duration: 35, instructor: "Sarah" },
  { name: "React", duration: 30, instructor: "Mike" },
];
console.log(courses[1].instructor);
console.log(courses[0].duration);
courses[2].duration = 32;
console.log(courses[0], [1], [2]);

//Answer11
console.log("Value of Math.PT is:", Math.PI);
console.log("2 to the ppower of 5:", Math.pow(2, 5));
console.log("Absolute value of-25:", Math.abs(-25));

//Answer12
console.log(Math.floor(7.8));
console.log(Math.ceil(7.2));
console.log(Math.pow(3, 4));
console.log(Math.abs(-100));

//Answer13
console.log(Math.random());
let num = Math.random() * 10;
console.log(num);
let num1 = Math.random() * 100;
console.log(num1);

//Answer14
let random = Math.random();
let multipliedBy5 = random * 5;
let multipliedBy20 = random * 20;
console.log("Random decimal:", random);
console.log("Random decimal * 5:", multipliedBy5);
console.log("Random decimal * 20:", multipliedBy20);

//Answer15
let step1 = Math.random();
console.log(step1);
let step2 = step1 * 10;
console.log(step2);
let step3 = Math.floor(step2);
console.log(step3);
let step4 = step3 + 1;
console.log(step4);

//Answer16
let random1 = Math.floor(Math.random() * 10) + 1;
console.log(random1);
let random2 = Math.floor(Math.random() * 10) + 1;
console.log(random2);
let random3 = Math.floor(Math.random() * 10) + 1;
console.log(random3);

//Answer17
let random1to100 = Math.floor(Math.random() * 100) + 1;
let diceRoll = Math.floor(Math.random() * 6) + 1;
let starRating = Math.floor(Math.random() * 5) + 1;
console.log("Random number (1 to 100):", random1to100);
console.log("Dice roll (1 to 6):", diceRoll);
console.log("Star rating (1 to 5):", starRating);

//Answer18
// Dice roll (1 to 6)
let diceRoll1 = Math.floor(Math.random() * 6) + 1;
let randomDay = Math.floor(Math.random() * 7) + 1;
let randomMonth = Math.floor(Math.random() * 12) + 1;
let randomAge = Math.floor(Math.random() * (25 - 18 + 1)) + 18;
console.log("Dice roll (1–6):", diceRoll1);
console.log("Random day of the week (1–7):", randomDay);
console.log("Random month (1–12):", randomMonth);
console.log("Random age (18–25):", randomAge);

//Answer19
let random5to10 = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
let random50to100 = Math.floor(Math.random() * (100 - 50 + 1)) + 50;
let random1to1000 = Math.floor(Math.random() * (1000 - 1 + 1)) + 1;
console.log("Random number (5 to 10):", random5to10);
console.log("Random number (50 to 100):", random50to100);
console.log("Random number (1 to 1000):", random1to1000);

//Answer20
let examScore = Math.floor(Math.random() * (100 - 0 + 1)) + 0;
let temperature = Math.floor(Math.random() * (40 - (-10) + 1)) + (-10);
let productPrice = Math.floor(Math.random() * (500 - 100 + 1)) + 100;
console.log("Random Exam Score (0–100):", examScore);
console.log("Random Temperature (°C):", temperature);
console.log("Random Product Price:", productPrice);

//Answer21
let colors = ["red", "green", "blue", "yellow", "purple"];
let randomIndex = Math.floor(Math.random() * colors.length);
let randomColor = colors[randomIndex];
console.log("Random Index:", randomIndex);
console.log("Random Color:", randomColor);

//Answer22
let foods = ["Pizza", "Burger", "Pasta", "Sushi"];
let randomFoodIndex = Math.floor(Math.random() * foods.length);
console.log("Today's special:", foods[randomFoodIndex]);
let favorites = ["Ice Cream", "Chocolate", "Coffee", "Sandwich", "Cake"];
let randomFavoriteIndex = Math.floor(Math.random() * favorites.length);
console.log("Random favorite item:", favorites[randomFavoriteIndex]);

//Answer23
let players = [
  { name: "Alice", score: 0 },
  { name: "Bob", score: 0 },
  { name: "Charlie", score: 0 }
];
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}
players[0].score = rollDice(); // Alice
players[1].score = rollDice(); // Bob
players[2].score = rollDice(); // Charlie
console.log("Dice Game Results:");
players.forEach(player => {
  console.log(player.name + " rolled: " + player.score);
});

//Answer24
let products = [
  { name: "Phone", price: 20000, discount: 0 },
  { name: "Laptop", price: 50000, discount: 0 }
];
function getRandomDiscount() {
  return Math.floor(Math.random() * (20 - 5 + 1)) + 5;
}
products[0].discount = getRandomDiscount();
products[1].discount = getRandomDiscount();
console.log("Product Discounts:");
products.forEach(product => {
  console.log(product.name + " - Discount: " + product.discount + "%");
});

//Answer25
let game = {
  player1: { name: "Alice", health: 100, damage: 0 },
  player2: { name: "Bob", health: 100, damage: 0 }
};
function getRandomDamage() {
  return Math.floor(Math.random() * (30 - 10 + 1)) + 10;
}
game.player1.damage = getRandomDamage();
game.player2.damage = getRandomDamage();
console.log("Game Damage Results:");
console.log(game.player1.name + " dealt damage: " + game.player1.damage);
console.log(game.player2.name + " dealt damage: " + game.player2.damage);

//Answer26
let weather = {
  monday: { temp: 0, humidity: 0 },
  tuesday: { temp: 0, humidity: 0 }
};
function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
weather.monday.temp = getRandom(20, 35);
weather.monday.humidity = getRandom(40, 80);
weather.tuesday.temp = getRandom(20, 35);
weather.tuesday.humidity = getRandom(40, 80);
console.log("Weather Report:");
console.log("Monday:", weather.monday);
console.log("Tuesday:", weather.tuesday);

//Answer27
// Student database
let students1 = [
  { name: "Emma", math: 0, science: 0 },
  { name: "Liam", math: 0, science: 0 },
  { name: "Olivia", math: 0, science: 0 }
];
function getRandomScore() {
  return Math.floor(Math.random() * (100 - 60 + 1)) + 60;
}
students1.forEach(student => {
  student.math = getRandomScore();
  student.science = getRandomScore();
});
console.log("Student Scores:");
students1.forEach(student => {
  console.log(
    student.name +
    " | Math: " + student.math +
    " | Science: " + student.science
  );
});

//Answer28
let tickets = [];
function generateTicket() {
  return Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
}
for (let i = 0; i < 5; i++) {
  tickets.push(generateTicket());
}
console.log("🎟️ Lottery Tickets:", tickets);
let winningNumber = generateTicket();
console.log("🏆 Winning Ticket Number:", winningNumber);
