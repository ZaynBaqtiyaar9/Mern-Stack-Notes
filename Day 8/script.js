//Answer1
const car = {
  brand: "Toyota",
  model: "Camry",
  price: "$25000",
  displayinfo() {
    let display = (`Brand:${this.brand} Model:${this.model} Price:${this.price}`)
    return display;
  },
  applyDiscount(price, discount) {
    return price - (price * discount / 100);
  }
};
console.log(car.displayinfo());
console.log("Price after dIscount on the car is:", car.applyDiscount(25000, 15));

//Answer2
const student = {
  name: "John",
  subjects: [
    { name: "Math", marks: 85 },
    { name: "Science", marks: 90 },
    { name: "English", marks: 88 }
  ],

  calculateAverage() {
    let totalMarks = 0;

    for (let subject of this.subjects) {
      totalMarks += subject.marks;
    }

    return totalMarks / this.subjects.length;
  },

  displayReport() {
    let average = this.calculateAverage();
    console.log(`Student Name: ${this.name}`);
    console.log(`Average Marks: ${average.toFixed(2)}`);
  }
};
student.displayReport();

//Answer3
const safeDivide = (a, b) => {
  try {
    if (b == 0) {
      throw "Cannot divide by zero";
    }
    return a / b;

  } catch (error) {
    console.log("Error: ", error);
    return null;
  }
}
console.log(safeDivide(10, 5));
console.log(safeDivide(0, 5));
console.log(safeDivide(10, 0));

//Answer4
const arr = [1, 2, 3, 4, 5];
const getElement = (arr, index) => {

  try {
    if (index < 0) {
      throw "Index cannot be negative";
    } else if (index >= arr.length) {
      throw "Index out of bounds!";
    }
    return arr[index];
  } catch (error) {
    console.log("Error: ", error);
    return null
  }
}
console.log(getElement(arr, -1));
console.log(getElement(arr, 7));
console.log(getElement(arr, 3));

//Answer5
const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9 / 5) + 32;
}
console.log("Celsius to Fahrenheit:", celsiusToFahrenheit(55));

const fahrenheitToCelsius = (fahrenheit) => {
  return (fahrenheit - 32) * 5 / 9;
}
console.log("Fahrenheit to Celsius:", celsiusToFahrenheit(54));

const celcuisTemperaurte = [0, 10, 20, 30, 40];
let convert = celcuisTemperaurte.map(elem => elem * 2);
console.log("All Celsuis value converted to Fahrenheit:", convert);

//Answer6
let numbers = [12, 5, 8, 21, 16, 3, 18, 9];
let greaterThan10 = numbers.filter(elem => elem > 10);
console.log(greaterThan10);
let square = greaterThan10.map(num => num * num);
console.log("Final Result", square);

//Answer7
let count = 10;

let timer = setInterval(() => {
  console.log(count);
  if (count === 0) {
    console.log("Time's up!");
    clearInterval(timer);
  }
  count--;
}, 1000);

//Answer8
function animateText(text) {
  for (let i = 0; i < text.length; i++) {
    setTimeout(() => {
      console.log(text.slice(0, i + 1));
    }, (i + 1) * 200);
  }
}
animateText("Hello");

//Answer9
const timer1 = {
  seconds: 0,
  intervalId: null,

  start() {
    if (this.intervalId !== null) return;
    this.intervalId = setInterval(() => {
      this.seconds++;
      console.log(`Seconds: ${this.seconds}`);
    }, 1000);
  },
  stop() {
    clearInterval(this.intervalId);
    this.intervalId = null;
  },
  reset() {
    this.seconds = 0;
    console.log("Timer reset to 0");
  }
};
timer1.start();

setTimeout(() => {
  timer1.stop();
  timer1.reset();
}, 5000);

//Answer10
const person = {
  firstName: "John",
  lastName: "Doe",
  greet() {
    setTimeout(() => {
      console.log(`Hello, ${this.firstName} ${this.lastName}`);
    }, 2000);
  }
};
person.greet();


