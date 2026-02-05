//JavaScript Day 14: Async & Await - Detailed Notes

//1. Introduction to Async/Await
//The Problem with Promise Chains
/*
fetchUserData()
.then((user)=>{
    console.log("User:",user);
    return fetchUserDataPosts(user.id);
})
.then((posts)=>{
    console.log("Posts:",posts);
    return fetchPostComments(posts[0].id);
})
.then((Comments)=>{
    console.log("Comments:",Comments)
})
.catch((error)=>{
    console.log("Error:",error)
});

//The Solution with Async/Await

async function getUserContent() {
   try{
    const user = await fetchUserData();
    console.log("User",user);

    const posts = await fetchUserPosts(user.id);
    console.log("Post:",posts);

    const Comments = await fetchPostComments(posts[0].id);
    console.log("Comment",Comments);
   } catch(error){
    console.log("Error:",error);
   }
}

getUserContent();


//2. The async Keyword
//Example 1: Normal Function vs Async Function

//Noraml Function
function normalGreeting() {
    return "Hello, Student!";
}

console.log(normalGreeting());

// Async Function
async function asyncGreeting() {
    return "Hello, Student!";
}

console.log(asyncGreeting());

asyncGreeting().then((message)=>{
    console.log(message);
})

//Example 2: Async Function Returning Different Values

 // Returning a string
async function getCourseName() {
    return "JavaScript Fundamentals"
}

getCourseName().then(name=> console.log(name));


//Returning a number
async function getStudentCount() {
    return 50;
}

getStudentCount().then(count=>console.log(count));

//// Returning an object
async function getStudentInfo() {
    return{
        name: "Ali",
        rollNo: 101,
        course:"web Development"
    };
}
getStudentInfo().then(info=> console.log(info));

//Example 3: Async Function with Errors

async function divideNumbers(a,b) {
    if(b===0){
        throw new Error("Cannot divide by zero!");
    }
    return a/b;
}

divideNumbers(10,2)
.then(result => console.log("Result:",result))
.catch(error=> console.log("Error:", error.message));

divideNumbers(10,0)
.then(result => console.log("Result:",result))
.catch(error=> console.log("Error:", error.message));


//3. The await Keyword

//Without await (Non-blocking)
function orderCoffee(){
    console.log("Odrer placed");
    makeCoffee();
    console.log("Do other things while coffee is being made");
}

// With await (Blocking):
 async function orderCoffee(){
    console.log("Odrer placed");
    await makeCoffee();
    console.log("Coffee received, now I can drink it");
}

///Example 1: Basic await Usage

// Simulating an API call that takes 2 seconds
function fetchStudentData(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve({
                name:"Ahmed", grade:"A"
            });
        }, 2000);
    })
}
// Execution pauses here for 2 seconds
async function displayStudent(){
    console.log("Fetching Student data...")

    const student = await fetchStudentData();

    console.log("Student Name:",student.name);
    console.log("Student Grade:",student.grade);
}

displayStudent();

//Example 2: Multiple await Calls

function step1(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("Step1: Gathering ingredients")
            resolve();
        }, 1000);
    });
}

function step2(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("Step2:Mixing ingredient ")
            resolve();
        }, 1000);
    });
}
function step3(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("Step1: Baking in oven")
            resolve();
        }, 1000);
    });
}

async function bakeCake() {
    console.log("Starting to bake...");

    await step1();
    await step2();
    await step3();

    console.log("Cake is ready!")

}

bakeCake();


//Example 3: The Difference Between With and Without await
function slowTask(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve("Task completed")
        }, 2000);
    })
}

async function WithoutAwait() {
    console.log("Start");
    slowTask()
    console.log("End");
}

WithoutAwait();


async function withAwait() {
    console.log("start");
    await slowTask();
    console.log("End")
}

withAwait();
*/
//4. Sequential Execution: The Power of await

// function generateRollNumber(){
//     return new Promise((resolve) => {
//        const delay = Math.random()*2000;
//        setTimeout(() => {
//         const rollNo = Math.floor(Math.random()*100)+1;
//         console.log("Generated Roll no:",rollNo);
//        }, delay);
//     })
// }
// WITHOUT await (chaotic order)
// async function assignRollNumbersChaotic() {
//     console.log("---Starting Assignment----");

//     generateRollNumber();
//     generateRollNumber();
//     generateRollNumber();
//     console.log("--- Assignment Complete--- ");

// }

// assignRollNumbersChaotic();

//The Solution: Sequential Control with await

//// WITH await (predictable order)
// function generateRollNumber(){
//     return new Promise((resolve) => {
//        const delay = Math.random()*2000;
//        setTimeout(() => {
//         const rollNo = Math.floor(Math.random()*100)+1;
//         console.log("Generated Roll no:",rollNo);
//        }, delay);
//     })
// }
// async function assignRollNumbersOrdered() {
//     console.log("---Starting Assignment----");

//    await generateRollNumber();
//    await generateRollNumber();
//    await generateRollNumber();


//     console.log("--- Assignment Complete--- ");

// }

// assignRollNumbersOrdered();

// //Example: Processing Exam Submissions

// function processExam(studentName){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const score =  Math.floor(Math.random()*100);
//             console.log(`${studentName}:${score} marks`);
//             resolve(score);
//         }, 1000);
//     });
// }

// async function gradeExams() {
//     console.log("Grading started...");


//     const score1 = await processExam("Ali")
//      const score2 = await processExam("Sara")
//       const score3 = await processExam("Ahmed")

//     const average = (score1+score2+score3)/3;
//     console.log("class Average:",average.toFixed(2));


// }

// gradeExams();


//5. Refactoring Promise Chains to Async/Await

// function changeLight(color,duration){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log(`Traffic light:${color}`);
//             resolve();
//         }, duration);
//     });
// }


// changeLight("RED",3000)
// .then(()=> changeLight("YELLOW",1000))
// .then(()=>changeLight("GREEN",3000))
// .then(()=> console.log("Traffic cycle complete"))
// .catch((error)=> console.log("Error",error))


// New Way (Async/Await):

// async function trafficLightCycle() {
//     try{
//         await changeLight("RED",3000);
//         await changeLight("YELLOW",1000);
//         await changeLight("GREEN",3000);
//         console.log("Traffic cycle complete");
//     } catch(error){
//         console.log("Error",error);
//     }
// }

// trafficLightCycle();

//Example 2: User Registration Flow
// old way (promise chain):

// function validateEmail(email){
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             if(email.includes("@")){
//                 resolve(email);
//             } else {
//                 reject("Invalid email")
//             }
//         }, 1000);
//     });
// }


// function checkEmailExists(email){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const exists = false ;
//             if(exists) {
//                 reject("Email already registered")
//             } else{
//                 resolve(email);
//             }
//         }, 1000);
//     });
// }

// function createUser(email){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve({id:123,email:email});
//         }, 1000);
//     });
// }

// // validateEmail("user@example.com")
// // .then((email)=> checkEmailExists(email))
// // .then((email)=>createUser(email))
// // .then((user)=> console.log("User created:",user))
// // .catch((error)=>console.log("Registration failed:",error));

// // New Way (Async/Await)
// async function registerUser(email) {
//     try{
//         await validateEmail(email);
//         await checkEmailExists(email);
//         const user = await createUser(email);
//         console.log("User created:",user);
//     } catch(error){
//         console.log("Registration failed",error)
//     }
// }
// registerUser("User@example.com")

//Example 3: Data Processing Pipeline

//Old Way (Promise Chain):

// function fetchData(){
//     return new Promise((resolve) => {
//         setTimeout(() => resolve([1,2,3,4,5]), 1000);
//     })
// }
// function processData(data){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const processed = data.map(num=>num*2);
//             resolve(processed)
//         }, 1000);
//     })
// }
// function saveData(data){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Saved:",data);
//             resolve("Success")
//         }, 1000);
//     });
// }

// // fetchData()
// // .then((data)=>{
// //     console.log("Fetched:",data);
// //     return saveData(data);
// // })
// // .then((processed)=>{
// //     console.log("Processed:",processed);
// //     return saveData(processed);
// // })

// // .then((result)=>console.log("Result:",result))
// // .catch((error)=> console.log("Error:",error));

// //New Way (Async/Await):

// async function dataPipeline() {
//     try{
//         const data = await fetchData();
//         console.log("Fetched:",data);

//         const processed = await processData(data);
//         console.log("Processed:",processed);

//         const result = await saveData(processed);
//         console.log("Result:",result);

//     } catch(error){
//         console.log("Error:",error);
//     }
// }
// dataPipeline();


//6. Error Handling with Try/Catch

// function riskyOperation(){
//     return new Promise((resolve, reject) => {
//         const success = Math.random()>0.5;
//         setTimeout(() => {
//             if(success){
//                 resolve("Operation Successful");
//             } else{
//                 reject("Operation failed");
//             }
//         }, 1000);
//     })
// }

// async function performOperation() {
//     try{
//         console.log("Starting operation...");
//         const result = await riskyOperation();
//         console.log(result);
//     } catch(error){
//      console.log("Caught error:",error);
//     }

// }

// performOperation();

// //Example 2: Multiple Operations with Error Handling

// function checkInternet(){
//     return new Promise((resolve, reject) => {
//         const isOnline = true;
//         setTimeout(() => {
//             if(isOnline){
//                 resolve("Internet connected")
//             } else{
//                 reject("No Internet connection")
//             }
//         }, 500);
//     })
// }
// function downloadFile(filename){
//     return new Promise((resolve, reject) => {
//         const fileExists = true;
//         setTimeout(() => {
//             if(fileExists){
//                 resolve(`Downloaded: ${filename}`)
//             } else{
//                 reject(`File not found:${filename}`)
//             }
//         }, 1500);
//     })
// }
// function installFile(filename){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(`Installed:${filename}`)
//         }, 1000);
//     });
// }

// async function downloadAndnstall(filename) {
//     try{

//         // step 1: check internet
//         const internetStatus = await checkInternet();
//         console.log(internetStatus);

//         //step 2: Download File
//         const doownloadStatus = await downloadFile(filename);
//         console.log(doownloadStatus);

//         // Step 3: install file

//         const installStatus = await installFile(filename);
//         console.log(installStatus);

//         console.log("All done!")

//     }
//     catch(error){
//         console.log("Process failed",error);
//         console.log("please try again later");
//     }
// }

// downloadAndnstall("ReatJS-setup.exe");

//Example 3: Handling Specific Errors

// function validateAge(age){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if(age<0){
//                 reject({type: "INVALID_AGE",message:"Age cannot be negative"});
//             } else if(age<18){
//                 reject({type:"UNDERAGE",message:"Must be 18 or older"});
//             } else{
//                 resolve("Age verified");{

//                 }

//             }
//         }, 1000);
//     })
// }


// async function registerStudent(name,age) {
//     try{
//     console.log(`Registering ${name}...`)
//     await validateAge(age);
//     console.log("Registration succesful!")
//     } catch(error){
//         if(error.type=== "INVALID_AGE"){
//             console.log("Error",error.message);
//             console.log("please enter a valid age");
//         } else if(error.type=== "UNDERAGE"){
//             console.log("Error",error.message)
//             console.log("parent consent required")
//         } else {
//             console.log("Unknown error:",error);
//         }
//     }

// }
// registerStudent("Ali",16);


//Example 4: Try/Catch with Finally

// function processPayment(amount){
//     return new Promise((resolve, reject) => {
//      setTimeout(() => {
//         const success = amount <= 1000;
//         if(success){
//             resolve(`Payment of $${amount} processed`);
//         }else{
//             reject(`Payment of $${amount} failed:Insufficient balance`);
//         }
//      }, 2000);
//     });
// }

//Example 4: Try/Catch with Finally
// async function MakePayment(amount) {
//     console.log("Processing payment...")

//     try{
//       const result = await processPayment(amount);
//       console.log("Success:",result);

//     } catch(error){
//       console.log("Failed:",error);
//     } finally{
//         console.log("Transaction complete");
//         console.log("Receipt sent to email");
//     }
// }

// MakePayment(500);

// MakePayment(500);


//7. Practice Exercises
//Exercise 1: Weather App Simulation

// function fetchWeatherData(city){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const WeatherData = {
//                 Lahore: {
//                     temp:25, condition:" Sunny"
//                 },
//                 karachi: { temp:30, condition:"Hot"},
//                 Islamabad:{ tepm:20, condition:"Pleasant"}
//             };
//             if(WeatherData[city]){
//                 resolve(WeatherData[city]);
//             }else{
//                 reject(`Weather data not found for ${city}`)
//             }
//         }, 1500);
//     })
// }

// async function getWeather() {
//     try{
//         const Weather = await fetchWeatherData("Lahore")
//         console.log(`Temperature:${Weather.temp}°C`);
//         console.log(`Condition:${Weather.condition}`);
//      } catch{
//         console.log("Error",error);
//      }
// }

//getWeather();

//Exercise 2: Student Grade Calculator

// function fetchStudentGrade(studentId){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const grades = {
//                 math:85,
//                 english:90,
//                 sccience:88
//             };
//             resolve(grades)
//         }, 1000);
//     });
// }

// function CalculateAverage(grades){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const subjects = Object.keys(grades);
//             const total = subjects.reduces((sum,subject)=>sum+grades[subject],0);
//             const average = total / subjects.length;
//             resolve(average);
//         }, 500);
//     })
// }

// async function getStudentReport(studentId) {
//     try{
//         const grades = await fetchStudentGrade(studentId);
//         console.log("Grades:",grades);

//         const average = await CalculateAverage(grades);
//         console.log("AVerage:",average);

//         if(average >= 90){
//             console.log("Grade A");
//         } else if(average >= 80){
//             console.log("Grade B");
//         } else{
//             console.log("G")
//         }
//     }catch(error){
//         console.log("Error",error);
//     }
// }
// getStudentReport(101)

// function getData(){
//     fetchData(data)
//     .then(response=>{
//         console.log("Response received:",response)
//         return processData(response);
//     })
//     .then(result => {
//         console.log("Processing complete:",result);
//     })
//     .catch(error=>{
//         console.log("Error:",error);
//     })
// }
// getData();

// async function getData() {
//   try {
//     const response = await fetchData()
//     console.log("Response received:", response)

//     const result = await processData(response)
//     console.log("Processing complete:", result);

//   } catch (error) {
//     console.log("Error:", error);
//   }
// }


// const cart = [
//   { item: "Laptop", price: 50000, quantity: 1 },
//   { item: "Mouse", price: 500, quantity: 2 },
//   { item: "Keyboard", price: 1500, quantity: 1 }
// ];
// function calculateTotal(cart) {
//   return cart.reduce((total, product) => {
//     return total + (product.price * product.quantity);
//   }, 0);
// }

// console.log(calculateTotal(cart))

// const numbers = [4, 11, 2, 15, 8, 20]
// const finalArray = numbers.filter(n => n >= 10).map(n => n * 5);
// console.log(finalArray);