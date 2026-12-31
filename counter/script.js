const count = document.querySelector('.count');
const AddBtn = document.querySelector('.AddBtn');
const MinusBtn = document.querySelector('.minusBtn');

let counter = 0;
function Adder(){
    counter++;
    count.textContent = counter;
}

AddBtn.addEventListener("click", Adder);

function Diductor(){
    counter--;
    count.textContent = counter;
}

MinusBtn.addEventListener("click", Diductor);


// deligation?
