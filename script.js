const number = document.querySelector(".Number");
const typeNumber = document.querySelector(".typenumber");
const xNumber = Math.floor(Math.random() * 20) + 1;
const check = document.querySelector(".check");
const box = document.querySelector(".box");
const tryamount = document.querySelector(".tryamount");
const highscore = document.querySelector(".highscore");
const againbtn = document.querySelector(".againbtn");
const guessing = document.querySelector(".guessing");
let x = 20;

function Check() {
  if (typeNumber.value == xNumber) {
    box.style.backgroundColor = "green";
    number.style.color = "white";
    number.textContent = xNumber;
    highscore.textContent = 21 - x;
  } else {
    x = x - 1;
    tryamount.textContent = x;
  }
  if (typeNumber.value > xNumber) {
    guessing.textContent = "Too High !!!";
  } else if (typeNumber.value < xNumber) {
    guessing.textContent = "Too Low !!!";
  } else {
    guessing.textContent = "Correct !!! ";
  }
}

check.addEventListener("click", Check);
againbtn.addEventListener("click", reset);
typeNumber.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    Check();
  }
});
function reset() {
  number.textContent = "?";
  typeNumber.value = "";
  x = 20;
  tryamount.textContent = x;
  box.style.backgroundColor = "white";
  number.style.color = "black";
}
