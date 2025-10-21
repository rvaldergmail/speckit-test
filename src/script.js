const clockElement = document.getElementById('clock');
let time = 15 * 60;
let isPaused = false; // New variable to track pause state

const interval = setInterval(() => {
  if (!isPaused && time > 0) { // Only decrement if not paused and time is greater than 0
    time--;
    const minutes = Math.floor(time / 60).toString().padStart(2, '0');
    const seconds = (time % 60).toString().padStart(2, '0');
    clockElement.textContent = `${minutes}:${seconds}`;
  }

  if (time <= 0) {
    clearInterval(interval);
    clockElement.textContent = "Time's up!";
  }
}, 1000);

document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && time > 0) { // Only toggle if time is not up
    event.preventDefault(); // Prevent default spacebar behavior (scrolling)
    isPaused = !isPaused;
  }
});
