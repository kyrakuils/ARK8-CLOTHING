console.log('hallo');
// div nav > ul bij de eerste menuButton
let menuButton = document.querySelector("nav > ul li:nth-of-type(3) a")
let sluitButton = document.querySelector("nav div button")
let hetMenu = document.querySelector("nav > div")

menuButton.addEventListener("click", toggleMenu)
sluitButton.addEventListener("click", toggleMenu)

function toggleMenu(){
    hetMenu.classList.toggle("is-open")
}
