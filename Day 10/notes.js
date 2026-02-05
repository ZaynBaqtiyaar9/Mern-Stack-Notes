//The Document Object Model (DOM)
///The document Object
////// Method 1: See it as HTML
console.log(document);
console.dir(document);
///Selecting Elements by ID
document.getElementById("id_name")
////Select the Main Image
let mainImage = document.getElementById("mainImg");
console.log(mainImage);
////Select the Heading
let heading = document.getElementById("heading1");
console.log(heading);
////Check if Element Exists
let element = document.getElementById("nonexistent");
console.log(element);

///Selecting Elements by Class Name
document.getElementsByClassName("class_name")
////Select All Small Images
let oldImages = document.getElementsByClassName("oldImg");
console.log(oldImages);
console.log(oldImages.length);
////Access Individual Elements
let oldImages1 = document.getElementsByClassName("oldImg");
console.log(oldImages1[0]);
console.log(oldImages1[1]);
console.log(oldImages1[2]);
////Loop Through the Collection
let oldImages2 = document.getElementsByClassName("oldImg");
for (let i = 0; i < oldImages2.length; i++) {
  console.log(oldImages2[i]);
}
///Select Box Links
let boxLinks = document.getElementsByClassName("boxLink");
console.log(boxLinks);
////Selecting Elements by Tag Name
document.getElementsByTagName("tag_name")
////Select All Paragraphs
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
////Count Elements
let paragraphs1 = document.getElementsByTagName("p");
console.log(paragraphs1.length);
////Select All Links
let allLinks = document.getElementsByTagName("a");
console.log(allLinks);
console.log(allLinks.length);
////Select All Images
let allImages = document.getElementsByTagName("img");
console.log(allImages);

//Query Selectors (The Modern Way!)
////Select by ID
let heading2 = document.querySelector("#heading1");
console.log(heading2);
////Select by Class (First Match Only)
let firstOldImage = document.querySelector(".oldImg");
console.log(firstOldImage);
////Select All Elements with querySelectorAll
let allOldImages = document.querySelectorAll(".oldImg");
console.log(allOldImages);
////Select by Tag
let firstParagraph = document.querySelector("p");
console.log(firstParagraph);
//// Complex Selectors (Links Inside a Specific Div)
let boxLinks1 = document.querySelectorAll(".box a");
console.log(boxLinks1);

//Reading and Changing Content
// Once you select an element, you'll want to read or change what's inside it. JavaScript gives you three
// properties for this

//innerText
////Get Visible Text
let para = document.querySelector("#description");
console.log(para.innerText);
////Change Heading Text
let heading3 = document.querySelector("#heading1");
heading3.innerText = "Our Amazing Solar System";
////Get Text from Multiple Elements
let firstPara = document.querySelector("p");
console.log(firstPara.innerText);

// textContent
////Get All Text Content
let paraa = document.querySelector("#description");
console.log(paraa.textContent);
////Change Text Content
let heading3 = document.querySelector("h1");
heading3.textContent = "Welcome to Space!";
////Compare with innerText
let element1 = document.querySelector("#description");
console.log(element1.innerText);
console.log(element1.textContent);

// innerHTML
////See the HTML Structure
let para1 = document.querySelector("p");
console.log(para1.innerHTML);
////Add HTML Tags
let heading4 = document.querySelector("#heading1");
heading4.innerHTML = "<u>The Solar System</u>";
//// Add Complex HTML
let heading5 = document.querySelector("h1");
heading5.innerHTML = "The <span style='color: gold;'>Solar</span> System";
////Read Links from Paragraph
let para3 = document.querySelector("p");
console.log(para3.innerHTML);