// Array slice() Method
// Example 1: Basic slicing
let numbers = [1, 2, 3, 4, 5];
let sliced = numbers.slice(1, 4);
console.log(sliced);
console.log(numbers);
// Example 2: Slicing from index to end
let fruits = ["apple", "banana", "mango", "orange", "grape"];
let lastThree = fruits.slice(2);
console.log(lastThree);
// Example 3: Getting first few elements
let colors = ["red", "green", "blue", "yellow", "purple"];
let firstTwo = colors.slice(0, 2);
console.log(firstTwo);
let letters = ["a", "b", "c", "d", "e"];
console.log(letters.slice(-2));
console.log(letters.slice(1, -1));
// Example 5: Creating a copy of entire array
let original = [10, 20, 30];
let copy = original.slice();
copy[0] = 99;
console.log(original);
console.log(copy);

//Array splice() - Advanced Usage
// Example 1: Removing and capturing deleted elements
let colors1 = ["red", "green", "blue", "yellow", "purple"];
let removed = colors1.splice(1, 2);
console.log(removed);
console.log(colors1);
// Example 2: Replacing multiple elements
let numbers1 = [1, 2, 3, 4, 5];
numbers1.splice(1, 3, 10, 20, 30);
console.log(numbers1);
// Example 3: Inserting multiple elements without deletion
let arr = [1, 5];
arr.splice(1, 0, 2, 3, 4);
console.log(arr); // [1, 2, 3, 4, 5]
// Example 4: Removing from end using negative index
let items = ["a", "b", "c", "d", "e"];
items.splice(-2, 2);
console.log(items); // ["a", "b", "c"]
// Example 5: Replacing single element
let fruits1 = ["apple", "banana", "mango"];
fruits1.splice(1, 1, "orange");
console.log(fruits1);

//Array sort() Method
// Example 1: Sorting strings alphabetically
let fruits2 = ["banana", "apple", "mango", "cherry"];
fruits2.sort();
console.log(fruits2);
// Example 2: Sorting numbers (WARNING: unexpected behavior!)
let numbers2 = [10, 5, 40, 25, 1000];
numbers2.sort();
console.log(numbers2);
// Example 3: Sorting numbers correctly with compare function
let scores1 = [85, 92, 78, 95, 88];
scores1.sort((a, b) => a - b);
console.log(scores1);
// Example 4: Sorting in descending order
let values = [3, 1, 4, 1, 5, 9, 2, 6];
values.sort((a, b) => b - a);
console.log(values);
// Example 5: Case-insensitive string sorting
let names = ["charlie", "Alice", "bob", "David"];
names.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
console.log(names); // ["Alice", "bob", "charlie", "David"]

//Array join() Method
// Example 1: Basic join with default separator
let colors2 = ["red", "green", "blue"];
let result1 = colors2.join();
console.log(result1);
// Example 2: Join with space separator
let words = ["Hello", "World", "JavaScript"];
let sentence = words.join(" ");
console.log(sentence); // "Hello World JavaScript"
// Example 3: Join with hyphen
let date = ["2024", "12", "25"];
let formatted = date.join("-");
console.log(formatted); // "2024-12-25"
// Example 4: Join with empty string
let letters1 = ["J", "a", "v", "a"];
let word = letters1.join("");
console.log(word); // "Java"
// Example 5: Join with custom separator
let items1 = ["apple", "banana", "mango"];
let list3 = items1.join(" | ");
console.log(list3); // "apple | banana | mango"

//Array toString() Method
// Example 1: Basic toString
let numbers3 = [1, 2, 3, 4, 5];
let str = numbers3.toString();
console.log(str); // "1,2,3,4,5"
console.log(typeof str); // "string"
// Example 2: toString with nested arrays
let nested1 = [[1, 2], [3, 4]];
console.log(nested1.toString()); // "1,2,3,4"
// Example 3: toString vs join
let fruits4 = ["apple", "banana", "mango"];
console.log(fruits4.toString()); // "apple,banana,mango"
console.log(fruits4.join()); // "apple,banana,mango" (same result)
// Example 4: toString with mixed types
let mixed = [1, "hello", true, 3.14];
console.log(mixed.toString()); // "1,hello,true,3.14"
// Example 5: Using toString for display
let colors3 = ["red", "green", "blue"];
console.log("Colors: " + colors4.toString()); // "Colors: red,green,blue"


//Creating Arrays with Array() Constructor
// Example 1: Creating empty array
let arr11 = new Array();
console.log(arr11); // []
console.log(arr11.length); // 0
// Example 2: Creating array with specific length
let arr22 = new Array(5);
console.log(arr22); // [empty × 5]
console.log(arr22.length); // 5
// Example 3: Creating array with elements
let arr3 = new Array(1, 2, 3, 4);
console.log(arr3); // [1, 2, 3, 4]
// Example 4: Array literal vs constructor
let literal = [5]; // Array with one element: 5
let constructor = new Array(5); // Array with length 5
console.log(literal); // [5]
console.log(constructor); // [empty × 5]
// Example 5: Filling array after creation
let numbers4 = new Array(3);
numbers4[0] = 10;
numbers4[1] = 20;
numbers4[2] = 30;
console.log(numbers4); // [10, 20, 30]

//Checking if Something is an Array
// Example 1: Basic array check
let arr4 = [1, 2, 3];
console.log(Array.isArray(arr4)); // true
// Example 2: Checking non-arrays
console.log(Array.isArray("hello")); // false
console.log(Array.isArray(123)); // false
console.log(Array.isArray(true)); // false
// Example 3: Why typeof doesn't work
let numbers7 = [1, 2, 3];
console.log(typeof numbers7); // "object" (not helpful!)
console.log(Array.isArray(numbers7)); // true (correct!)
// Example 4: Checking empty array
let empty = [];
console.log(Array.isArray(empty)); // true
// Example 5: Using in conditional
let data1 = [10, 20, 30];
if (Array.isArray(data1)) {
  console.log("It's an array with " + data.length + " elements");
} else {
  console.log("Not an array");
}

// Multi-dimensional Arrays (Deep Dive)
// Example 1: 2D array - Simple grid
let grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(grid[0][0]); // 1
console.log(grid[1][2]); // 6
console.log(grid[2][1]); // 8
// Example 2: Student records with multiple data
let students = [
  ["Alice", 20, [85, 90, 92]],
  ["Bob", 21, [78, 85, 88]],
  ["Charlie", 19, [92, 88, 95]]
];
console.log(students[0][0]); // "Alice"
console.log(students[1][2][0]); // 78 (Bob's first score)
// Example 3: Seating arrangement
let classroom = [
  ["Alice", "Bob", "Charlie"],
  ["David", "Eve", "Frank"],
  ["Grace", "Henry", "Iris"]
];
console.log(classroom[0][1]);
console.log(classroom[2][2]);
// Example 4: Modifying nested arrays
let matrix = [
  [1, 2],
  [3, 4]
];
matrix[0][1] = 20;
matrix[1][0] = 30;
console.log(matrix);
// Example 5: Iterating through 2D array
let numbers6 = [
  [1, 2, 3],
  [4, 5, 6]
];
console.log("Row 0:", numbers6[0]);
console.log("Row 1:", numbers6[1]);

//Array Length and Empty Elements
// Example 1: Length property
let arr12 = [10, 20, 30, 40];
console.log(arr12.length); // 4
// Example 2: Changing length manually (truncates array)
let numbers5 = [1, 2, 3, 4, 5];
numbers5.length = 3;
console.log(numbers5);
// Example 3: Increasing length creates empty slots
let items2 = [1, 2];
items2.length = 5;
console.log(items2);
console.log(items2[3]);
// Example 4: Adding element beyond current length
let colors4 = ["red", "green"];
colors4[5] = "blue";
console.log(colors4);
console.log(colors4.length);
// Example 5: Clearing an array
let data = [1, 2, 3, 4, 5];
data.length = 0;
console.log(data);

//Combining Multiple Array Methods
// Example 1: Clean, sort, and join
let tags = [" javascript ", " HTML ", " css ", " React "];
let cleaned = [];
cleaned.push(tags[0].trim().toLowerCase());
cleaned.push(tags[1].trim().toLowerCase());
cleaned.push(tags[2].trim().toLowerCase());
cleaned.push(tags[3].trim().toLowerCase());
cleaned.sort();
let result = cleaned.join(", ");
console.log(result);
// Example 2: Slice and reverse
let numbers8 = [1, 2, 3, 4, 5, 6, 7, 8];
let middle = numbers8.slice(2, 6);
middle.reverse();
console.log(middle);
// Example 3: Concat and sort
let list1 = ["zebra", "apple"];
let list2 = ["mango", "banana"];
let combined = list1.concat(list2);
combined.sort();
console.log(combined);
// Example 4: Splice and push
let queue = ["first", "second", "third"];
let removed1 = queue.splice(0, 1);
queue.push(removed1[0]);
console.log(queue);
// Example 5: Multiple operations on array
let scores2 = [85, 92, 78, 95, 88];
scores2.push(90);
scores2.sort((a, b) => b - a);
let top3 = scores2.slice(0, 3);
console.log(top3);

//Array Best Practices and Common Patterns
// Example 1: Checking array before operations
let data2 = [1, 2, 3];
if (Array.isArray(data2) && data2.length > 0) {
  console.log("First element:", data2[0]);
}
// Example 2: Safe access to array elements
let colors4 = ["red", "green", "blue"];
let index1 = 5;
if (index1 >= 0 && index1 < colors4.length) {
  console.log(colors4[index1]);
} else {
  console.log("Index out of bounds");
}
// Example 3: Creating a copy before modifying
let original1 = [1, 2, 3, 4, 5];
let copy = original1.slice();
copy.reverse();
console.log(original1);
console.log(copy);
// Example 4: Building arrays incrementally
let evenNumbers = [];
evenNumbers.push(2);
evenNumbers.push(4);
evenNumbers.push(6);
evenNumbers.push(8);
console.log(evenNumbers);
// Example 5: Removing duplicates manually
let nums1 = [1, 2, 2, 3, 3, 3, 4];
let unique = [];
if (unique.indexOf(nums1[0]) === --1) unique.push(nums1[0]);
if (unique.indexOf(nums1[1]) === --1) unique.push(nums1[1]);
if (unique.indexOf(nums1[2]) === --1) unique.push(nums1[2]);
// Continue pattern...
console.log(unique);

//Working with Array Copies vs References
// Example 1: Simple values vs array references
let num1 = 5;
let num2 = num1;
num2 = 10;
console.log(num1);
let arr1 = [1, 2, 3];
let arr2 = arr1;
arr2[0] = 99;
console.log(arr1);
// Example 2: Creating true copy with slice
let original2 = [1, 2, 3];
let copy = original2.slice();
copy[0] = 99;
console.log(original2);
console.log(copy);
// Example 3: Nested arrays - shallow copy issue
let nested = [[1, 2], [3, 4]];
let copy2 = nested.slice();
copy2[0][0] = 99;
console.log(nested);
// Example 4: Multiple references to same array
let colors6 = ["red", "green", "blue"];
let palette1 = colors6;
let palette2 = colors6;
palette1.push("yellow");
console.log(colors6);
console.log(palette2);
// Example 5: Comparing arrays
let a = [1, 2, 3];
let b = [1, 2, 3];
let c = a;
console.log(a === b);
console.log(a === c);

//Array Manipulation Patterns
// Example 1: Swapping elements
let arr13 = ["a", "b", "c", "d"];
let temp = arr13[0];
arr13[0] = arr13[3];
arr13[3] = temp;
console.log(arr13);
// Example 2: Rotating array (move first to last)
let numbers4 = [1, 2, 3, 4, 5];
let first = numbers4.shift();
numbers4.push(first);
console.log(numbers4);
// Example 3: Removing specific value
let items2 = ["apple", "banana", "mango", "banana"];
let index = items2.indexOf("banana");
if (index !== --1) {
  items2.splice(index, 1);
}
console.log(items2);
// Example 4: Inserting at specific position
let list = ["a", "c", "d"];
list.splice(1, 0, "b");
console.log(list);
// Example 5: Building array from pieces
let part1 = [1, 2];
let part2 = [3, 4];
let part3 = [5, 6];
let complete = part1.concat(part2).concat(part3);
console.log(complete);


//Array Edge Cases and Gotchas
// Example 1: Empty array is truthy
let arr14 = [];
if (arr14) {
  console.log("Empty array is truthy!");
}
if (arr14.length === 0) {
  console.log("But length is 0");
}
// Example 2: Negative indices don't work for access
let numbers11 = [1, 2, 3, 4, 5];
console.log(numbers11[--1]);
console.log(numbers11[numbers.length - 1]);
// Example 3: Sort without compare function
let nums = [1, 10, 2, 20, 3, 30];
nums.sort();
console.log(nums);
// Example 4: Modifying array during iteration
let items3 = [1, 2, 3, 4, 5];
// Be careful when modifying array you're iterating over
items3.pop();
items3.pop();
console.log(items3);
// Example 5: Array with holes
let sparse = [1, , , 4];
console.log(sparse.length);
console.log(sparse[1]);
console.log(sparse[2]);


//Practical Array Applications
// Example 1: Shopping cart
let cart = [];
cart.push("Laptop");
cart.push("Mouse");
cart.push("Keyboard");
console.log("Cart items:", cart.length);
console.log("Items:", cart.join(", "));
// Example 2: Playlist management
let playlist = ["Song1", "Song2", "Song3"];
console.log("Now playing:", playlist[0]);
let played = playlist.shift();
console.log("Played:", played);
console.log("Remaining:", playlist);
// Example 3: High score tracking
let scores = [150, 200, 180, 220, 190];
scores.sort((a, b) => b - a);
console.log("High score:", scores[0]);
console.log("Top 3:", scores.slice(0, 3));
// Example 4: Task list
let tasks = ["Buy groceries", "Clean room", "Study JavaScript"];
console.log("Total tasks:", tasks.length);
let completed = tasks.splice(1, 1);
console.log("Completed:", completed[0]);
console.log("Remaining tasks:", tasks);
// Example 5: Contact list
let contacts = [];
contacts.push("Alice: 1234567890");
contacts.push("Bob: 9876543210");
contacts.push("Charlie: 5555555555");
let found = contacts[contacts.indexOf("Bob: 9876543210")];
if (found) {
  console.log("Found contact:", found);
}