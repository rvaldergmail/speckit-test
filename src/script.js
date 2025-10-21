const clockElement = document.getElementById('clock');
let time = 15 * 60;

const interval = setInterval(() => {
  time--;
  const minutes = Math.floor(time / 60).toString().padStart(2, '0');
  const seconds = (time % 60).toString().padStart(2, '0');
  clockElement.textContent = `${minutes}:${seconds}`;

  if (time <= 0) {
    clearInterval(interval);
    clockElement.textContent = "Time's up!";
  }
}, 1000);
