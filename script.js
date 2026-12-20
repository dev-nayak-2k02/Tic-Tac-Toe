const board = document.querySelector(".board");
const squares = document.querySelectorAll(".squares");
const msg = document.querySelector(".message");
const restartBtn = document.querySelector(".restart-btn");

const players = ["X", "O"];

let currentPlayer = players[0];
msg.textContent = `X's turn`;

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", () => {
    if (squares[i].textContent !== "" || checkWinner(currentPlayer)) {
      return;
    }

    squares[i].textContent = currentPlayer;

    if (checkWinner(currentPlayer)) {
      msg.textContent = `${currentPlayer} is the winner, start new game`;
      return;
    }

    if (checkTie()) {
      msg.textContent = `The game is a tie, Start a new game`;
      return;
    }

    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];

    if (currentPlayer === players[0]) {
      msg.textContent = `X's turn`;
    } else {
      msg.textContent = `O's turn`;
    }
  });
}

//check winner
function checkWinner(currentPlayer){
    for(let i=0; i<winningPatterns.length; i++){
        const[a,b,c] = winningPatterns[i];
        if(squares[a].textContent === currentPlayer &&
            squares[b].textContent === currentPlayer &&
            squares[c].textContent === currentPlayer
        ){
            return true;
        }
    }
    return false;
}

//check tie 
function checkTie() {
  for (let i = 0; i < squares.length; i++) {
    if (squares[i].textContent === "") {
      return false;
    }
  }
  return true;
}

//click on button to restart
restartBtn.addEventListener('click', ()=>{
    for(let i=0; i<squares.length; i++){
        squares[i].textContent = ''
    }
    return
})