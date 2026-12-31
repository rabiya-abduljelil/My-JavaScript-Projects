const readMoreBtn = document.querySelector(".More");
const details = document.querySelector(".details");
const closeBtn = document.querySelector(".close");

readMoreBtn.addEventListener("click", function () {
    details.classList.add("show");
});

closeBtn.addEventListener("click", function () {
    details.classList.remove("show");
});
