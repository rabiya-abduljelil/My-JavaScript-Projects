const themebtn = document.querySelector('.theme')

themebtn.addEventListener("click", ()=> {
    document.body.classList.toggle('dark')
    theme = (theme == 'Light') ? 'dark' : 'Light'
    themebtn.textContent = (theme == 'Light' ? 'dark' : 'Light')
});
