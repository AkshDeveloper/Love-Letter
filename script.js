const rejectBtn = document.getElementById("reject");
const acceptBtn = document.getElementById("accept");

let count = 0;
let x = 0;
let y = 0;
rejectBtn.addEventListener("click", () => {
  const xNum = Math.random() * 250;  // left-right
  const yNum = Math.random() * 250;  // up-down
  x = xNum;
  y = yNum;
  rejectBtn.style.left = `${x}px`;
  rejectBtn.style.top = `${y}px`;
});

rejectBtn.addEventListener("dblclick", () => {
    alert("You can't reject me!");
});


const body = document.querySelector("body");
const div = document.querySelector(".popup");
const toggle = document.querySelector(".toggle");

acceptBtn.addEventListener("click", () => {
    div.classList.toggle("display");
    x = 59;
    y = 80;
    rejectBtn.style.left = `${x}%`;
    rejectBtn.style.top = `${y}%`;
});

toggle.addEventListener("click", () => {
    div.classList.remove("display");
});