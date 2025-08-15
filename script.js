
let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("btn");
let title = document.querySelector("h1");


let turnX = true;


let winningPatterns = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6]  // diagonal top-right to bottom-left
];


function checkWinner() {
  for (let pattern of winningPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      // Winner found
      title.innerText = `🎉 Player ${pos1} Wins!`;
      disableBoxes();
      return;
    }
  }


  let filled = [...boxes].every(box => box.innerText !== "");
  if (filled) {
    title.innerText = "😮 It's a Draw!";
  }
}


function disableBoxes() {
  boxes.forEach(box => box.disabled = true);
}


function enableBoxes() {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
  });
  title.innerText = "TIC TAC TOE";
  turnX = true;
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX) {
      box.innerText = "X";
      box.style.color = "blue";
    } else {
      box.innerText = "O";
      box.style.color = "red";
    }
    box.disabled = true;
    turnX = !turnX; // switch turn
    checkWinner();
  });
});


resetBtn.addEventListener("click", enableBoxes);
