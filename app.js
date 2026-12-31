let timeLeft = 25 * 60;
let timerId = null;
let catAnimId = null;
let isFrameOne = true;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const catDisplay = document.getElementById('cat-display');
const tutorialDisplay = document.getElementById('tutorial');

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function playAnimation() {
  if (catAnimId !== null) clearInterval(catAnimId);
  catAnimId = setInterval(() => {
    isFrameOne = !isFrameOne;
    catDisplay.src = isFrameOne ? 'assets/cat1.png' : 'assets/cat2.png';
  }, 500);
}

function stopAnimation(staticImage) {
  if (catAnimId !== null) clearInterval(catAnimId);
  catDisplay.src = staticImage;
}

catDisplay.addEventListener('click', () => {
  if (timerId !== null) return;
  
  tutorialDisplay.textContent = 'Focusing...';
  startBtn.textContent = 'Purring...';
  playAnimation();
  
  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();
    
    if (timeLeft <= 0) {
      clearInterval(timerId);
      stopAnimation();
      startBtn.textContent = 'Done!';
      tutorialDisplay.textContent = 'Great job!';
    }
  }, 1000);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAnimation('assets/cat2.png');
    document.title = "Hey! Come back!";
    tutorialDisplay.textContent = 'Get back to work!';
  } else {
    if (timerId !== null) {
      playAnimation();
      tutorialDisplay.textContent = 'Focusing...';
    }
    document.title = "SnoozeCat Timer";
  }
});