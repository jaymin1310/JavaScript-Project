let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let turn0 = true;
let newbtn = document.querySelector("#new");
let msg = document.querySelector(".msgcont");
let winmsg = document.querySelector("#win");
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let flag = 0;
let cnt = 0;
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("button click");
    if (turn0 == true) {
      box.innerText = "X";
      turn0 = false;
    } else {
      box.innerText = "O";
      turn0 = true;
    }
    cnt++;
    box.disabled = true;
    let found = checkWinner();
    if (cnt === 9 && !found) {
      winmsg.innerText = `match is draw`;
      msg.classList.remove("hide");
    }
  });
});
const showwinner = (winner) => {
  winmsg.innerText = `congratulation winner is ${winner}`;
  msg.classList.remove("hide");
  boxes.forEach((box) => {
    box.disabled = true;
  });
};
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let val1 = boxes[pattern[0]].innerText;
    let val2 = boxes[pattern[1]].innerText;
    let val3 = boxes[pattern[2]].innerText;
    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val2 === val3) {
        console.log("winner");
        showwinner(val1);
        return true;
      }
    }
  }
  return false;
};
const rst = () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  flag = 0;
  cnt = 0;
  turn0 = true;
};
newbtn.addEventListener("click", () => {
  rst();
  msg.classList.add("hide");
});
reset.addEventListener("click", () => {
  rst();
  flag = 0;
  cnt = 0;
  msg.classList.add("hide");
});
