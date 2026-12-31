

const box = document.getElementsByClassName('.box');

let counter = 10;
Number.innerText = counter;

setInterval(() => {
    if(counter >= 0){
        Number.innerText = counter;
        counter--;
    }else{
        cont.classList.toggle("active");
        Number.innerText = "Happy New Year";
    }
})