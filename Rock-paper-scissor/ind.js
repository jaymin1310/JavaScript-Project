let user = 0;
let cp = 0;
const button = document.querySelectorAll(".btn");
const usco = document.querySelector("#uscr");
const csco = document.querySelector("#cscr");
const newg = document.querySelector(".newbtn");
let msg = document.querySelector(".msg");
newg.addEventListener("click", () => {
  user = 0;
  cp = 0;
  usco.innerText = user;
  csco.innerText = cp;
  msg.innerText = "Choose your move";
  msg.style.backgroundColor = "rgb(13, 58, 155)";
});
const pchoice = () => {
  const pick = ["rock", "paper", "scissor"];
  const idx = Math.floor(Math.random() * 3);
  return pick[idx];
};
const draw = () => {
  msg.innerText = "Game draw play again";
};
const declareWinner = (userWin, ucho, pcho) => {
  if (userWin) {
    user++;
    usco.innerText = user;
    msg.style.backgroundColor = "green";
    msg.innerText = `You Win! ${ucho} beats ${pcho}`;
  } else {
    cp++;
    csco.innerText = cp;
    msg.style.backgroundColor = "red";
    msg.innerText = `You Loss! ${pcho} beats ${ucho}`;
  }
};
const playgame = (choice) => {
  console.log(choice);
  const cpchoice = pchoice();
  console.log(cpchoice);
  if (cpchoice === choice) {
    draw();
  } else {
    let userWin = true;
    if (choice === "rock") {
      userWin = cpchoice === "paper" ? false : true;
    } else if (choice === "paper") {
      userWin = cpchoice === "scissor" ? false : true;
    } else {
      userWin = cpchoice === "rock" ? false : true;
    }
    declareWinner(userWin, choice, cpchoice);
  }
};
button.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("button clicked");
    let choice = btn.getAttribute("id");
    playgame(choice);
  });
});
