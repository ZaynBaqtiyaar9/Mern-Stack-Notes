//Answer1
let userInput = " HeLLo JaVaScRiPt";
let cleanInput = userInput.trim().toLowerCase();
console.log(userInput);
console.log(cleanInput);

//Answer2
let email = " USER@EXAPLE.COM ";
let formattedEmail = email.trim().toLowerCase();
console.log(formattedEmail);

//Answer3
let sentence = "JavaScript is awesome and JavaScript is fun";
let indexAwesome = sentence.indexOf("awesome");
console.log("index of awesome is: ", indexAwesome);
let indexJavaScript = sentence.indexOf("JavaScript");
console.log("index of first occurrence of javascript: ", indexJavaScript);
let indexPython = sentence.indexOf("Python");
console.log("index of Python: ", indexPython);

//answer4
let message = "Welcome to coding class";
if (message.indexOf("coding")) {
  console.log("Found Coding");
} else {
  console.log("Coding Not Found");
}

//Answer5
let rawData = "  MESSY iNpuT  ";
let processedData = rawData.trim().toLowerCase();
console.log(rawData);
console.log(processedData);

//Answer6
let password = "MyP@sswOrd123";
let securePassword = password.trim().slice(0, 9);
console.log(securePassword);

//Answer7
let fullName = "Alexander Hamilton";
let firstName = fullName.slice(0, 9);
let lastName = fullName.slice(10);
console.log(firstName);
console.log(lastName);

//Answer8
let phone = "98765433210";
let areaCode = phone.slice(0, 4);
let lastFour = phone.slice(7);
let format = `Area code: ${areaCode},Last four:${lastFour}`;
console.log(format);

//Answer9
let announcement = "The event will happen on Monday and Monday only";
let updaedAnnouncement = announcement.replace("Monday", "Friday");
console.log(announcement);
console.log(updaedAnnouncement);

//Answer10
let template = "Hello NAME,welcome to our website";
let personalizedMessage = template.replace("NAME", "Alice");
console.log(personalizedMessage);

//Answer11
let colors = ["red", "green", "blue", "yellow"];
let lastIndex = colors.length - 1;
console.log(colors);
console.log(colors[0]);
console.log(colors[lastIndex]);
console.log(colors.length);

//Answer11
let scores = [85, 92, 78, 90, 88];
let modifiedscore = scores[2]
let modifiedReplace = scores[0] = 95;
console.log(modifiedscore);
console.log(modifiedReplace);
console.log(scores[0] + scores[1]);

//Answer12
let playlist = [""];
playlist.push("Song1");
playlist.push("Song2");
playlist.pop();
let removedsong = "Song2";
playlist.unshift("Song0");
console.log(playlist);
console.log(removedsong);

//Answer13
let queue = ["First", "Second", "Third"];
queue.shift();
let served = queue[0];
queue.push("Fourth");
queue.shift();
console.log(queue);
console.log(served);

//Answer14
let fruits = ["apples", "banana", "mango", "orange", "banana"];
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

//Answer15
let inventory = ["laptop", "mouse", "keyboard", "monitor"];
let inven1 = inventory.includes("mouse");
let inven2 = inventory.includes("printer");
if (inven1 == true) {
  console.log("Mouse is available");
}
if (inven2 == true) {
  console.log("Printer is available");
}

//Answer16
let morningClasses = ["Math", "English", "Science"];
let afternoonClasses = ["History", "Art", "PE"];
let fullschedule = morningClasses.concat(afternoonClasses);
console.log(fullschedule);
console.log(fullschedule.length);

//Answer17
let numbers = [1, 2, 3, 4, 5];
let reverse = numbers.reverse();
console.log(reverse);
console.log(numbers);

//Answer18
let months = ["Jan", "Feb", "Mar", "May", "June"];
months.splice(3, 0, "Apr");
console.log(months);

//Answer19
let students = ["Alice", "Bob", "Charlie", "Daiv", "Eve"];
students.splice(2, 1);
students.splice(2, 0, "Frank", "Grace");
console.log(students);

//Answer20
let original = [1, 2, 3];
let reference = original;
reference[0] = 99;
console.log(original);
console.log(reference);
//original and reference has same elements

//Answer21
let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];
console.log(arr1 == arr2);
console.log(arr1 === arr2);
//both are giving false result

//Answer22
let board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["X", "O", "X"]
];
console.log(board[0][1]);
console.log(board[2][2]);
board[1][1] = "O";
console.log(board);

//Answer23
let scores1 = [
  ["Alice", 85, 90, 92],
  ["Bob", 78, 85, 88],
  ["Charlie", 92, 88, 95]
]
console.log(scores1[0][2]);
console.log(scores1[2][0]);
let bobScores = scores[1];
let bobAverage = (bobScores[1] + bobScores[2] + bobScores[3]) / 3;
console.log("Bob's average score:", bobAverage);
scores[1][1] = 82;
console.log("Updated scores array:", scores);