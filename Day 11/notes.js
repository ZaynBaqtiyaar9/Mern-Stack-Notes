//Manipulating Attributes
////Example:GEt the ID of an element
let solarImg = document.querySelector('img');
let idName = solarImg.getAttribute('id');
console.log(idName);
////Example:Change the ID
let solarImg2 = document.querySelector('img');
solarImg2.setAttribute('id', 'galaxyImg');
////Change the image source
let solarImg3 = document.querySelector('a');
solarImg3.setAttribute('src', 'assets/earth.jpg');
////Example:Get and change a link's href
let link = document.querySelector('a');
console.log(link.getAttribute('href'));
link.setAttribute('href', 'https://nasa.gov');
////Example:Check if an attribute exists
let heading = document.querySelector('h1');
let headId = heading.getAttribute('id');
console.log(headId);

//Manipulating Style
////Example:Change text color
let heading1 = document.querySelector('h1');
heading1.style.color = 'orange';
////Example:Change background color (camelCase!)
let heading2 = document.querySelector('h1');
heading2.style.backgroundColor = 'black';
////Example:Change multiple style
let para = document.querySelector('h1');
para.style.color = 'white';
para.style.fontsize = '20px';
para.style.pading = '15px';
////Example:HIde an element
let box = document.querySelector('.box');
box.style.display = 'none';

//The classList property
////Example:Add a class
let para1 = document.querySelector('p');
para1.classList.add('green');
////Example:Remove a class
let para2 = document.querySelector('p');
para2.classList.remove('green');
////Example:Check if a class exists
let para3 = document.querySelector('p');
console.log(para3.classList.contains('green'));
////Example:Toggle a class
let para4 = document.querySelector('p');
para4.classList.toggle('green');
para4.classList.toggle('green');
////Example:TOggle on button click
// let box0 = document.querySelector('.box');
// let btn = document.querySelector('button');
// btn.addEventListener('click', function () {
//   box0.classList.toggle('highlight');
// });

//Navigation (DOM Traversal)
////Example:Find all children of an element
let box1 = document.querySelector('.box');
let boxChildren = box.children;
console.log(boxChildren);
////Example:Navigate from child to parengt
let list = document.querySelector('ul');
console.log(list.parentElement);
////Example:Get the next sibling
let list1 = document.querySelector('ul');
let firstItem = list1.children[0];
let secondItem = firstItem.nextElementSibling;
console.log(secondItem.innerText);
////Example:Access first and last  child
let box3 = document.querySelector('.box');
console.log(box.children[0]);
console.log(box.children[box.children.length - 1]);
////Example:Navigate through multiple siblings
let heading0 = document.querySelector('#heading1');
let nextEl = heading0.nextElementSibling;
let afterThat = nextEl.nextElementSibling;
console.log(afterThat.innerText);

//Adding Element to the Page
////Example:Create and add a button
let newBtn = document.createElement('button');
newBtn.innerText = "Explore Universe!";
let box4 = document.querySelector('.box');
box4.appendChild(newBtn);
////Add element to the start
let heading3 = document.createElement('h3');
heading3.innerText = "Welcome to Space!";
let body = document.querySelector('body');
body.prepend(heading);
////Example:Create a paragraph with styling
let newPara = document.createElement('p');
newPara.innerText = "The universe is vast and mysterious.";
newPara.style.color = 'cyan';
newPara.style.fontSize = '18px';
let box5 = document.querySelector('.box');
box5.appendChild(newPara);
////Example:Using insert Adjacent Element(precise placement)
let badge = document.createElement('span');
badge.innerText = " 🌟 New!";
let headingg = document.querySelector('h1');
headingg.insertAdjacentElement('beforeend', badge);
////Example"Add multiple element

let list2 = document.querySelector('ul');
let item1 = document.createElement('li');
item1.innerText = "Neptune:Ice Gaint";
let item2 = document.createElement('li');
item2.innerText = "Uranus:ice Gaint";
list2.appendChild(item1);
list2.appendChild(item2);

//insert Ajacent Element Position
////Example:Add before an element
let warning = document.createElement('p');
warning.innerTExt = "⚠️ Content may change";
let desc = document.querySelector('#description');
desc.insertAdjacentElement('beforebegin', warning);
////Example:Add inside,at the start
let icon = document.createElement('span');
icon.innerText = "🌍 ";
let heading5 = document.querySelector('h1');
heading5.insertAdjacentElement('afterbegin', icon);
////Example:Add inside,at the end
let arrow = document.createElement('span');
arrow.innerText = " →";
let heading6 = document.querySelector('h2');
heading6.insertAdjacentElement('beforeend', arrow);

//Remove Element from the page
////Example:Remove an element(Modern)
let oldImg = document.querySelector('.oldImg');
oldImg.remove();
////Example:Remove using parent(old way)
let imageContainer = document.querySelector('.images');
let oldImg1 = document.querySelector('.oldImg');
imageContainer.removeChild(oldImg);
////Example: Remove all images with class
let oldImg2 = document.querySelector('.oldImg');
for (let img of oldImages) {
  img.remove();
}
///Example:Remove on button cilck
let btn1 = document.querySelector('button');
let box6 = document.querySelector('.box');
btn1.addEventListener('click', function () {
  box6.remove();
});
////Example:Remove a specific
let lsit = document.querySelector('ul');
let firstItem2 = list.children[0];
firstItem2.remove();

//PRactice Exercises
////Exercise 1: Change Attributes
////Exercise 2: Style Elements
////Exercise 3: Use classList
////Exercise 4: Navigate the DOM
////Exercise 5: Add & Remove Elements