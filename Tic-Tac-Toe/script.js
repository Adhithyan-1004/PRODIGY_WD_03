const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const countdownEl = document.getElementById('countdown');
const startBtn = document.getElementById('startBtn');
const xScoreEl = document.getElementById('xScore');
const oScoreEl = document.getElementById('oScore');

const moveSound = document.getElementById('moveSound');
const winSound = document.getElementById('winSound');
const drawSound = document.getElementById('drawSound');

let board = Array(9).fill('');
let player = 'X';
let gameActive = false;
let scoreX = 0, scoreO = 0;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

startBtn.addEventListener('click', () => {
  resetGame();
  gameActive = true;
  startBtn.style.display = 'none';
});

function renderBoard() {
  boardEl.innerHTML = '';
  board.forEach((val, i) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.textContent = val;
    cell.addEventListener('click', () => handleClick(i));
    boardEl.appendChild(cell);
  });
}

function handleClick(i) {
  if (!gameActive || board[i] !== '') return;
  board[i] = player;
  playSound(moveSound);
  updateAfterMove();
}

function aiMove() {
  const empty = board.map((v, i) => v === '' ? i : null).filter(v => v !== null);
  const choice = empty[Math.floor(Math.random() * empty.length)];
  board[choice] = player;
  playSound(moveSound);
  updateAfterMove();
}

function updateAfterMove() {
  renderBoard();
  if (checkWinner(player)) {
    if (player === 'X') {
      scoreX++; xScoreEl.textContent = scoreX; statusEl.textContent = "You win!";
    } else {
      scoreO++; oScoreEl.textContent = scoreO; statusEl.textContent = "AI wins!";
    }
    playSound(winSound);
    endGame();
    return;
  }
  if (!board.includes('')) {
    statusEl.textContent = "It's a draw!";
    playSound(drawSound);
    endGame();
    return;
  }
  player = player === 'X' ? 'O' : 'X';
  statusEl.textContent = player === 'X' ? "Your turn" : "AI thinking...";
  if (player === 'O') setTimeout(aiMove, 500);
}

function checkWinner(p) {
  return winPatterns.some(pattern => pattern.every(i => board[i] === p));
}

function endGame() {
  gameActive = false;
  countdown(3);
}

function countdown(sec) {
  countdownEl.textContent = `Restarting in ${sec}...`;
  const timer = setInterval(() => {
    sec--;
    if (sec > 0) countdownEl.textContent = `Restarting in ${sec}...`;
    else {
      clearInterval(timer);
      resetGame();
    }
  }, 1000);
}

function resetGame() {
  board = Array(9).fill('');
  player = 'X';
  gameActive = true;
  renderBoard();
  statusEl.textContent = "Your turn";
  countdownEl.textContent = "";
}

// Safe sound play
function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(e => console.log('Audio play failed:', e));
}

// Init particles
particlesJS("particles-js", {
  particles: {
    number: { value: 50 },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3, random: true },
    move: { enable: true, speed: 1 }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" }
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 0.3 } },
      push: { particles_nb: 4 }
    }
  },
  retina_detect: true
});
