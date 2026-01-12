let slides = document.getElementsByClassName("slide")
let cur = 0

let next = document.getElementById("next")
let prev = document.getElementById("prev")

// ~knbiyno lewla 
slides[cur].style.display = "block"

next.addEventListener("click", function(){
    // & derna % ela slides length to make a loup of all imgs bch yrj3 l lewl dima  matalan endi 3 dyal img fa slides[0] hiya lewla o 1 hiya tanya o 2 hiya talta fch kaywsl l 3 khasna nkhliwh yrj3 l lewla okighandiro liha b % 7it 0 % 3 = 0 , 1 % 3 = 1 , 2 % 3 = 2 , wa akhiran 3 % 3 = 0 fa ghayrj3 lewla yani ma7dna knbrko ela next gh kytsalaw kayrj3 l lewla
    slides[cur].style.display = "none"
    cur = (cur + 1) % slides.length
    slides[cur].style.display = "block"
})

prev.addEventListener("click", function(){
    slides[cur].style.display = "none"
    cur = (cur - 1 + slides.length) % slides.length
    slides[cur].style.display = "block"
})