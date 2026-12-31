// query selector -- return just the first element that match
// query selectorall -- return all the elements that match
// getElementById and QuerySelector.....mostly used

console.log(document.querySelector('h1'));

console.log(document.getElementById('first-lorem'));
console.log(document.querySelectorAll('p'));

console.log(document.getElementsByClassName('second'));



// innerText
// innerContent
// innerHTML
// parentElement -- to find parent of current class


const ul = document.querySelector('.list');
const li = document.querySelectorAll('.list li');

console.log(ul);
console.log(li); 

const two = document.querySelector('.two');
two.innerHTML = "Changed";
two.innerContent;

// avoid innerHTML -- might cause security issue

// read and change attribute -- img.get and img.set
