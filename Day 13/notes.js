//JavaScript is single -threaded
///Synchronous Execution
console.log("Step1: Starting the program");
console.log("Step2:Doing some work");
console.log("Step3:Finishing up");
///The blocking problem
console.log("Before the long calculation");
for (let i = 0; i < 5000000000; i++) {
  //heavy calculation
}
console.log("After the long calculation");

//Synchoronous vs.Asynchonous Operation
///Synchronous Code:Instant Execution
let x = 10;
let y = 20;
let sum = x + y;
console.log(sum);
let name = "ALice";
let greeting = "Hello," + name;
console.log(greeting);
///Asynchronous Code:Operations that take time
console.log("Sarting");
setTimeout(() => {
  console.log("This appears after 2 seconds");

}, 2000);
console.log("Ending");

//I/O Bound vs. CPU Bound Tasks
///CPU Bound Tasks
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);

}
console.log("Calculating....");
let result = fibonacci(40);
console.log("Result:", result);
console.log("Done!");
///I/O Bound Tasks
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => console.log(data));
console.log("Requestsent,but not waiting!");

//setTimeout: Your First Async Function
console.log("1.Program starts");
setTimeout(() => {
  console.log("2.THis runs after 2 seconds");
}, 2000);
console.log("3.Program coninues immediately");
///Multuple Timers
console.log("Open CGC Portal");
setTimeout(() => {
  console.log("student data loaded");
}, 2000);
setTimeout(() => {
  console.log("FOoter loaded");
}, 500);
console.log("Portal structure ready");
////Example:Form Submission Simulation
function submitForm() {
  console.log("Submitting form...");
  setTimeout(() => {
    console.log("Form submitted successfully!");
    console.log("Readirecting to dashboard...");
  }, 1500);
  console.log("Please wait...");
}
submitForm();

//Callback functions
function greet(name, callback) {
  console.timeLog("Hello," + name);
  callback();
}
function sayGoodbye() {
  console.log("Goodbye!");
}
greet("Alice", sayGoodbye);
///Calback with Asynchronous Operation
function fetchSuentData(studentId, callback) {
  console.log("Fetching data for student ID:", studentId);
  setTimeout(() => {
    let studentData = {
      id: studentId,
      name: "Rahul Sharma",
      course: "Computer Science"
    };
    console.log("Data fetched successfully!");
    callback(studentData);
  }, 2000)
}
function displayStudent(data) {
  console.log("Displaying student:");
  console.log("Name:", data.name);
  console.log("Course:", data.course)
}
fetchStudentData(101, displayStudent);



