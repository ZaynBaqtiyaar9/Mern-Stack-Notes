//Introduction to array
///Example 1:Using console.log() method
console.log("Hello World");
///Example2:Using alert() method
alert("Welcome to javaScript");
///Example3:Calling methods on strings
let text = "JavaScript";
text.toUpperCase();
///Example4:Methods can return values
let message = "   hello  ";
let cleaned = message.trim();
console.log(cleaned);
///Example5:Some methods take arguments
let word = "Mountains";
word.slice(0, 5);

//.trim() Method
///Example1:Basic triming
let username = "  coding_wizard  ";
let clean = username.trim();
console.log(clean);
///Example2.Triming user input
let email = " user@example.com ";
let cleanEmail = email.trim();
console.log(cleanEmail);
///Example3:Only removes leading and trailing spaces
let text1 = " hello world ";
console.log(text.trim());
///Example4:Original string unchanged
let original = "  test  ";
let trimmed = original.trim();
console.log(original);
console.log(trimmed);
///Example5:Triming empty spaces
let input = "   ";
console.log(input.trim());

//Strings are Immutable
///Example1: Strng methods returns new strings
let greeting = "hello";
greeting.toUpperCase();
console.log(greeting);
///Example2:Must store the result
let message1 = "javascript";
let upper = message1.toUpperCase();
console.log(message1);
console.log(upper);
///Example3:Cannot change individual characters
let word1 = "cat";
word1[0] = "b";
console.log("word1");
///Example4:Mutilple operatoins create multiple strings
let text2 = " HELLO ";
let result = text.trim().toLowerCase();
console.log(text2);
console.log(result);
//Example5:Concatenation creates new strings
let first = "Hello";
let second = " World";
let combined = first + second;
console.log(first);
console.log(combined);

//Case Conversion Methods
///Example1:Converting to uppercase
let msg = "JavaScript is Fun";
console.log(msg.toUpperCase());
///Example2:Converting to lowercase
let shout = "STOP YELLING";
console.log(shout.toLowerCase());
///Example3:Comparing user input(case-insensitive)
let userinput = "YES";
if (userinput.toLowerCase() === "yes") {
  console.log("User agreed!");
}
///Example4:Mixed case conversion
let mixed = "HeLLo WoRLd";
console.log(mixed.toUpperCase());
console.log(mixed.toLowerCase());
//Example5:Working with email address
let email1 = "User@EXAMPLE.COM";
console.log(email.toLowerCase());

//String Methods with Arguments-index)f()
///Example1:Finding a character
let str = "Hello World";
console.log(str.indexOf("W"));
// Example 2: Finding a substring
let sentence = "I love JavaScript";
console.log(sentence.indexOf("love"));
console.log(sentence.indexOf("Java"));
// Example 3: Character not found
let text3 = "Hello World";
console.log(text3.indexOf("z"));
// Example 4: Case sensitivity
let word2 = "JavaScript";
console.log(word2.indexOf("java"));
console.log(word2.indexOf("Java"));
// Example 5: Checking if substring exists
let message2 = "Welcome to coding";
if (message2.indexOf("coding") !== --1) {
  console.log("Found the word coding!");
}

//Method Chaining
///Example1:Basic chaining
let msg1 = "  hello  ";
let result1 = msg1.trim().toUpperCase();
console.log(result1);
// Example 2: Three methods chained
let input1 = " JAVASCRIPT ";
let clean1 = input1.trim().toLowerCase().slice(0, 4);
console.log(clean1);
// Example 3: Cleaning user input
let username1 = " UserName123 ";
let processed = username1.trim().toLowerCase();
console.log(processed);
// Example 4: Complex chaining
let text4 = " Hello World ";
let output = text4.trim().toUpperCase().replace("HELLO", "HI");
console.log(output);
// Example 5: Order matters in chaining
let word3 = "javascript";
console.log(word3.slice(0, 4).toUpperCase());
console.log(word3.toUpperCase().slice(0, 4));

//Slicing Strings
///Example1:Basic slicing
let word4 = "Mountain";
console.log(word.slice(0, 5));
console.log(word.slice(5));
// Example 2: Extracting middle portion
let text5 = "JavaScript";
console.log(text5.slice(4, 10));
// Example 3: Slicing from an index to end
let message3 = "Hello World";
console.log(message3.slice(6));
// Example 4: Using negative indices (from end)
let lang = "JavaScript";
console.log(lang.slice(--6));
console.log(lang.slice(0, --6));
// Example 5: Getting first and last characters
let name1 = "Alexander";
console.log(name1.slice(0, 1));
console.log(name1.slice(--1));

//replacing Substring
//Basic replacing
let fruit = "I Love apple pie";
console.log(fruit.replace("apples", "cheery"));
// Example 2: Only first occurrence is replaced
let text6 = "I love apple pie and apple juice";
console.log(text6.replace("apple", "orange"));
// Example 3: Case sensitivity
let message4 = "Hello hello HELLO";
console.log(message4.replace("hello", "hi"));
// Example 4: Replacing spaces
let sentence1 = "Hello World";
console.log(sentence1.replace(" ", "-"));
// Example 5: Chaining with replace
let str1 = " javascript ";
let result2 = str.trim().replace("java", "type");
console.log(result2);

//Inroduction to Arrays
///Example1:Creating a simple array
let colors = ["red", "green", "blue"]
console.log(colors);
///Example2:Accessing array elements(0-indexed)
let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);
console.log(fruits[2]);
///Example3:Arrays with different data types
let mixed1 = ["hello", 42, true, 3.14];
console.log(mixed[1]);
console.log(mixed[3]);
///Example4:Array length property
let numbers = [10, 20, 30, 40];
console.log(numbers.length);
//Example5:Accessing last elements
let items = ["first", "second", "third", "fourth"];
let lastindex = items.lenght - 1;
console.log(items[lastindex]);

//Arrays are Mutuble
// Example 1: Changing an element
let fruits1 = ["mango", "apple", "litchi"];
fruits[0] = "banana";
console.log(fruits1);
// Example 2: Modifying multiple elements
let numbers1 = [1, 2, 3, 4];
numbers1[0] = 10;
numbers1[3] = 40;
console.log(numbers1);
// Example 3: Changing last element
let colors1 = ["red", "green", "blue"];
colors[colors1.length - 1] = "yellow";
console.log(colors);
// Example 4: Arrays vs Strings mutability
let arr = ["a", "b", "c"];
arr[0] = "z";
console.log(arr);
let str2 = "abc";
str2[0] = "z";
console.log(str2);
// Example 5: Updating based on condition
let scores = [85, 90, 75, 88];
if (scores[2] < 80) {
  scores[2] = 80;
}
console.log(scores);

//Basic Array Methods(End/Start)
///Example1:Using push() to add to end
let fruits2 = ["apple", "banana"];
fruits2.push("mango");
console.log(fruits2);
// Example 2: Using pop() to remove from end
let colors = ["red", "green", "blue"];
let removed = colors.pop();
console.log(removed);
console.log(colors);
// Example 3: Using unshift() to add to start
let numbers2 = [2, 3, 4];
numbers2.unshift(1);
console.log(numbers2);
// Example 4: Using shift() to remove from start
let items1 = ["first", "second", "third"];
let firstItem = items1.shift();
console.log(firstItem);
console.log(items1);
// Example 5: Combining multiple operations
let stack = [1, 2, 3];
stack.push(4);
stack.push(5);
stack.pop();
stack.unshift(0);
console.log(stack);

//Search and Merge Methods
///Example1:Using indexOf()
let fruits3 = ["apple", "banana", "mango"];
console.log(fruits3.indexOf("banana"));
console.log(fruits3.indexOf("grape"));
// Example 2: Using includes()
let colors = ["red", "green", "blue"];
console.log(colors.includes("green"));
console.log(colors.includes("yellow"));
// Example 3: Using concat()
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined1 = arr1.concat(arr2);
console.log(combined1);
// Example 4: Using reverse()
let numbers3 = [1, 2, 3, 4, 5];
numbers3.reverse();
console.log(numbers3);
// Example 5: Combining methods
let items2 = ["a", "b", "c"];
let moreItems = ["d", "e"];
let all = items2.concat(moreItems);
console.log(all.includes("c"));
console.log(all.indexOf("d"));

//The .splice() Method
//Example1:Inserting elements
let months = ["Jan", "March", "April"];
months.splice(1, 0, "Feb");
console.log(months);
// Example 2: Removing elements
let colors = ["red", "green", "blue", "yellow"];
colors.splice(2, 1);
console.log(colors);
// Example 3: Replacing elements
let fruits = ["apple", "banana", "mango"];
fruits.splice(1, 1, "orange");
console.log(fruits);
// Example 4: Removing and adding multiple elements
let numbers4 = [1, 2, 5, 6];
numbers.splice(2, 0, 3, 4);
console.log(numbers4);
// Example 5: Removing multiple elements
let items3 = ["a", "b", "c", "d", "e"];
items3.splice(1, 3);
console.log(items3);

//Array Refernece
///Exaample1:Arrays with same values are not equal
console.log([1, 2] == [1, 2]);
// console.log([1, 2] === [1, 2]);
// Example 2: Copying a reference
let arr11 = [1, 2, 3];
let arr22 = arr11;
arr2[0] = 99;
console.log(arr11);
console.log(arr22);
// Example 3: Both variables point to same array
let colors = ["red", "green"];
let palette = colors;
palette.push("blue");
console.log(colors);
console.log(palette);
// Example 4: Comparing references
let a = [1, 2, 3];
let b = a;
console.log(a === b);
let c = [1, 2, 3];
console.log(a === c);
// Example 5: Independent arrays
let original1 = [1, 2, 3];
let copy = [1, 2, 3];
copy[0] = 99;
console.log(original1);
console.log(copy);

//Nested Arrays
///Example1:Basic nested array
let grid = [[1, 2], [3, 4]];
console.log(grid[0]);
console.log(grid[1]);
// Example 2: Tic-tac-toe board
let board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["O", "X", "X"]
];
console.log(board[0][0]);
console.log(board[2][2]);
// Example 3: Student grades
let grades = [
  ["Alice", 85, 90, 92],
  ["Bob", 78, 88, 84],
  ["Charlie", 92, 95, 88]
];
console.log(grades[0][0]);
console.log(grades[1][2]);
// Example 4: Modifying nested arrays
let matrix = [[1, 2], [3, 4]];
matrix[0][1] = 20;
console.log(matrix);
// Example 5: Complex nested structure
let data = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(data[1][1]);
console.log(data[2][0]); 