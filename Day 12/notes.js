//DOM Events
///Event Listeneres with (addEventListener)
////Basic Button Click
let btn = document.querySelector("button");
btn.addEventListener("click", function () {
  console.log("Button was clicked!");
  alert("You clicked me!");
})
////Multiple LIsteners on same Elements
let button = document.querySelector("#myBtn");
button.addEventListener("click", function () {
  console.log("First action");
});
button.addEventListener("click", function () {
  console.log("Second action");
});
////Paragraph Click Counter
let para = document.querySelector("p");
let count = 0;
para.addEventListener("click", function () {
  count++;
  para.innerText = 'You clicked me ${count} times!';
});

//Mouse and Pointer Events
////Hover Color Change
let box = document.querySelector(".box");
box.addEventListener("mouseenter", function () {
  box.computedStyleMap.backgroundColor = "yellow";
  console.log("Mouse entered!");
});
box.addEventListener("mouseleave", function () {
  box.computedStyleMap.backgroundColor = "white";
});
////Click to Toggle Visibility
let hideBtn = document.querySelector("#hideBtn");
let content = document.querySelector("#content");
hideBtn.addEventListener("click", function () {
  if (content.style.display === "none") {
    content.style.display = "block";
    hideBtn.innerText = "Hide";
  } else {
    content.style.display = "none";
    hideBtn.innerText = "Show";
  }
});
////Double Click to edit
let heading = document.querySelector("#head2");
heading.addEventListener("dblclick", function () {
  heading.innerText = "You double-clicked me!";
  heading.style.color = "red";
});
////Interactive Card Hover
let card = document.querySelector(".card");
card.addEventListener("mouseenter", function () {
  card.style.transform = "scale(1.1)";
  card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
});
card.addEventListener("mouseleave", function () {
  card.style.transform = "scale(1)";
  card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
});

/// this Keyword in Event Listeners
////Universal Color Changer
let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let button1 = document.querySelector("button");
function changeColor() {
  this.style.backgroundColor = "lightblue";
  console.log(this.innerText + " was clicked!");
}
h1.addEventListener("click", changeColor);
h2.addEventListener("click", changeColor);
button1.addEventListener("click", changeColor);
////Toggle Class on Click
let boxes = document.querySelectorAll(".box");
function toggleActive() {
  this.classList.toggle("active");
}
for (let box of boxes) {
  box.addEventListener("click", toggleActive);
}
////Delete Button
let deleteButtons = document.querySelectorAll(".delete-btn");
function removeItem() {
  this.parentElement.remove();
  console.log("Item deleted!");
}
for (let btn of deleteButtons) {
  btn.addEventListener("click", removeItem);
}
////Highlight on Hover (Multiple Elements)
let menuItems = document.querySelectorAll(".menu-item");
function highlight() {
  for (let item of menuItems) {
    item.style.fontWeight = "normal";
  }
  this.style.fontWeight = "bold";
}
for (let item of menuItems) {
  item.addEventListener("click", highlight);
}

//Keyboard Events
////Display Typed Character
let input = document.querySelector("input");
input.addEventListener("keydown", function (event) {
  console.log("Key:", event.key);
  console.log("Code:", event.code);
});
////Arrow Key Navigation (Game Controls)
let player = document.querySelector("#player");
document.addEventListener("keydown", function (event) {
  if (event.code === "ArrowUp") {
    console.log("Move Up");
    player.style.top = (parseInt(player.style.top) - 10) + "px";
  } else if (event.code === "ArrowDown") {
    console.log("Move Down");
    player.style.top = (parseInt(player.style.top) + 10) + "px";
  } else if (event.code === "ArrowLeft") {
    console.log("Move Left");
    player.style.left = (parseInt(player.style.left) - 10) + "px";
  } else if (event.code === "ArrowRight") {
    console.log("Move Right");
    player.style.left = (parseInt(player.style.left) + 10) + "px";
  }
});
////Enter Key to Submit
let searchBox = document.querySelector("#search");
searchBox.addEventListener("#keydown", function (event) {
  if (event.key === "Enter") {
    console.log("Searching for:", searchBox.value);
    alert("You searched for: " + searchBox.value);
  }
});
//// Keyboard Shortcut (Ctrl + S)
document.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.key === "s") {
    event.preventDefault(); // Stop browser from saving page
    console.log("Custom save triggered!");
    alert("Content saved!");
  }
});
////Character Limit Warning
let textarea = document.querySelector("textarea");
let counter = document.querySelector("#counter");
textarea.addEventListener("keyup", function () {
  let length = textarea.value.length;
  counter.innerText = length + " / 100 characters";

  if (length > 100) {
    counter.style.color = "red";
  } else {
    counter.style.color = "black";
  }
});

//Form Events & preventDefault()
////Basic Form Submission Prevention
let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
  event.preventDefault(); // STOP the page reload!
  console.log("Form submitted!");
});
////Login Form Handler
let loginForm = document.querySelector("#loginForm");
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let username = document.querySelector("#username").value;
  let password = document.querySelector("#password").value;

  console.log("Username:", username);
  console.log("Password:", password);

  alert("Welcome, " + username + "!");
});
////Form Validation
let signupForm = document.querySelector("#signup");
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = document.querySelector("#email").value;
  let age = document.querySelector("#age").value;

  if (age < 18) {
    alert("You must be 18 or older to sign up!");
  } else if (!email.includes("@")) {
    alert("Please enter a valid email!");
  } else {
    alert("Signup successful!");
    console.log("User registered:", email);
  }
});
////Search Form with Results Display
let searchForm = document.querySelector("#searchForm");
let results = document.querySelector("#results");
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let query = document.querySelector("#searchInput").value;
  results.innerText = `You searched for: "${query}"`;

  // Clear the input
  document.querySelector("#searchInput").value = "";
});

//Extracting Form Data
////Get Input Value
let nameInput = document.querySelector("#name");
let btn1 = document.querySelector("#submitBtn");
btn1.addEventListener("click", function () {
  let userName = nameInput.value; // Use .value for inputs!
  console.log("Name entered:", userName);
});
////Multiple Input Fields
let form1 = document.querySelector("form");
form1.addEventListener("submit", function (event) {
  event.preventDefault();

  let firstName = document.querySelector("#firstName").value;
  let lastName = document.querySelector("#lastName").value;
  let email = document.querySelector("#email").value;

  console.log("Full Name:", firstName + " " + lastName);
  console.log("Email:", email);
});
////Dropdown Selection
let dropdown = document.querySelector("#country");
let btn2 = document.querySelector("#selectBtn");
btn2.addEventListener("click", function () {
  let selected = dropdown.value;
  console.log("Selected country:", selected);
  alert("You selected: " + selected);
});

//Change vs Input Events
////Live Character Counter (input)
let textArea = document.querySelector("textarea");
let counter1 = document.querySelector("#charCount");
textArea.addEventListener("input", function () {
  let count = textArea.value.length;
  counter1.innerText = count + " characters";
});
////Final Submission (change)
let nameField = document.querySelector("#name");
nameField.addEventListener("change", function () {
  console.log("Final name:", nameField.value);
  alert("Name saved: " + nameField.value);
});
////Live Search Suggestions (input)
let searchBox1 = document.querySelector("#search");
let suggestions = document.querySelector("#suggestions");
searchBox1.addEventListener("input", function () {
  let query = searchBox1.value;

  if (query.length > 0) {
    suggestions.innerHTML = `
 <p>Searching for: ${query}</p>
 <p>Result 1: ${query} tutorial</p>
 <p>Result 2: ${query} guide</p>
 `;
  } else {
    suggestions.innerHTML = "";
  }
});
//// Password Strength Meter (input)
let password = document.querySelector("#password");
let strength = document.querySelector("#strength");
password.addEventListener("input", function () {
  let length = password.value.length;

  if (length < 4) {
    strength.innerText = "Weak";
    strength.style.color = "red";
  } else if (length < 8) {
    strength.innerText = "Medium";
    strength.style.color = "orange";
  } else {
    strength.innerText = "Strong";
    strength.style.color = "green";
  }
});
////Comparison - Both Events Together
let input1 = document.querySelector("#myInput");
input1.addEventListener("input", function () {
  console.log("Typing...", input1.value);
});
input1.addEventListener("change", function () {
  console.log("Final value:", input1.value);
  alert("You entered: " + input1.value);
});

//Practice Activity: Interactive Text Editor
// // Build a simple text editor where everything you type instantly appears in a styled paragraph below.
// // <h1>Live Text Editor</h1>
// // <input type="text" id="textInput" placeholder="Type something...">
// // <p id="display">Your text will appear here...</p>
// let input2 = document.querySelector("#textInput");
// let display = document.querySelector("#display");
// input2.addEventListener("input", function () {
//   display.innerText = input2.value;
// });
////Challenge: Add Features
let input3 = document.querySelector("#textInput");
let display3 = document.querySelector("#display");
let clearBtn = document.querySelector("#clearBtn");
let boldBtn = document.querySelector("#boldBtn");
// Live update
input3.addEventListener("#input1", function () {
  display3.innerText = input3.value;
});
// Clear button
clearBtn.addEventListener("click", function () {
  input3.value = "";
  display3.innerText = "Your text will appear here...";
});
// Bold toggle
boldBtn.addEventListener("click", function () {
  if (display3.style.fontWeight === "bold") {
    display3.style.fontWeight = "normal";
  } else {
    display3.style.fontWeight = "bold";
  }
});