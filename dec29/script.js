// let input = document.getElementById("username");

// Access the attributes
// console.log(input.getAttribute("id"));
// console.log(input.getAttribute("type"));
// console.log(input.getAttribute("value"));

//.classList -- to access and manipulate its properties
    // toggle -- to make it on and off
    // contains -- to check if it exist  -- its like "exits"

// const btn = document.getElementsByClassName('button')[0];

// setInterval(() => {
//     btn.classList.toggle('active')
// }, 5000);


// to create element -- document.creatElement("tag")

const list = document.querySelector('.courses');
const li1 = document.createElement('li');
li1.innerText = "List Item 1";

list.append(li1);

const li2 = document.createElement('li');
li2.innerText = "List Item 2";

list.append(li2);

console.log(list);