// ==============================
// DOM Elements
// ==============================

const boxes = document.querySelectorAll('.box');
const newGameBtn = document.querySelector('.new-game');

const winMsg = document.querySelector('.winner-msg');
const gameStatus = document.querySelector('#game-status');

// ==============================
// Game State
// ==============================

let turnO = true;
let count = 0;
let gameOver = false;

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

// ==============================
// Reset Game
// ==============================

const resetGame = () => {
  turnO = true;
  count = 0;
  gameOver = false;

  boxes.forEach((box) => {
    box.textContent = '';
    box.disabled = false;
    box.style.color = '';
    box.removeAttribute('aria-label');
  });

  winMsg.textContent = '';
  winMsg.classList.remove('show');

  gameStatus.textContent = "Player O's turn";
};

// ==============================
// Disable All Boxes
// ==============================

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

// ==============================
// Show Winner
// ==============================

const showWinner = (winner) => {
  gameOver = true;

  winMsg.textContent = `Congratulations! Player ${winner} wins!`;
  winMsg.classList.add('show');

  gameStatus.textContent = `Player ${winner} wins!`;

  disableBoxes();
};

// ==============================
// Game Draw
// ==============================

const gameDraw = () => {
  gameOver = true;

  winMsg.textContent = "It's a draw!";
  winMsg.classList.add('show');

  gameStatus.textContent = "Game over! It's a draw.";

  disableBoxes();
};

// ==============================
// Check Winner
// ==============================

const checkWinner = () => {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;

    const pos1Val = boxes[a].textContent;
    const pos2Val = boxes[b].textContent;
    const pos3Val = boxes[c].textContent;

    if (pos1Val !== '' && pos1Val === pos2Val && pos2Val === pos3Val) {
      showWinner(pos1Val);
      return true;
    }
  }

  return false;
};

// ==============================
// Handle Player Move
// ==============================

const handleMove = (box) => {
  if (gameOver || box.disabled) {
    return;
  }

  const currentPlayer = turnO ? 'O' : 'X';

  box.textContent = currentPlayer;
  box.style.color = currentPlayer === 'O' ? '#b0413e' : 'orange';
  box.disabled = true;
  box.setAttribute('aria-label', `Cell played by ${currentPlayer}`);

  count++;

  const isWinner = checkWinner();

  if (isWinner) {
    return;
  }

  if (count === 9) {
    gameDraw();
    return;
  }

  turnO = !turnO;

  gameStatus.textContent = `Player ${turnO ? 'O' : 'X'}'s turn`;
};

// ==============================
// Event Listeners
// ==============================

boxes.forEach((box) => {
  box.addEventListener('click', () => {
    handleMove(box);
  });
});

newGameBtn.addEventListener('click', resetGame);

// Initialize Game
resetGame();
