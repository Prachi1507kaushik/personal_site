const words = [
"Frontend Developer",
"Machine Learning Enthusiast",
"Data Analyst",
"Problem Solver"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {

currentWord = words[i];

if (!isDeleting) {
j++;
} else {
j--;
}

document.querySelector(".typing").textContent =
currentWord.substring(0, j);

if (!isDeleting && j === currentWord.length) {

isDeleting = true;

setTimeout(typeEffect, 1500);
return;

}

if (isDeleting && j === 0) {

isDeleting = false;

i++;

if (i === words.length) {
i = 0;
}

}

setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

window.addEventListener("scroll", () => {

document.querySelectorAll(".reveal")
.forEach(section => {

const position =
section.getBoundingClientRect().top;

if(position < window.innerHeight - 100){
section.classList.add("active");
}

});

});

particlesJS("particles-js", {
particles:{
number:{value:80},
size:{value:3},
move:{speed:2},
line_linked:{enable:true}
}
});