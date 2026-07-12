// Brühtimer: zählt von 2:30 Minuten herunter
(function () {
  const BREW_SECONDS = 150; // 2:30 Minuten

  const timeLeftEl = document.getElementById('timeLeft');
  const statusEl = document.getElementById('timerStatus');
  const startBtn = document.getElementById('startBtn');
  const resetBtn = document.getElementById('resetBtn');

  let remaining = BREW_SECONDS;
  let intervalId = null;

  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  function render() {
    timeLeftEl.textContent = formatTime(remaining);
  }

  function setStatus(text, cssClass) {
    statusEl.textContent = text;
    statusEl.className = 'timer-status' + (cssClass ? ' ' + cssClass : '');
  }

  function tick() {
    remaining -= 1;
    render();
    if (remaining <= 0) {
      stopTimer();
      setStatus('fertig', 'done');
    }
  }

  function startTimer() {
    if (intervalId !== null) return; // läuft bereits
    if (remaining <= 0) return; // schon fertig
    intervalId = setInterval(tick, 1000);
    setStatus('läuft', 'running');
    startBtn.textContent = 'Läuft …';
    startBtn.disabled = true;
  }

  function stopTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    startBtn.textContent = 'Start';
    startBtn.disabled = false;
  }

  function resetTimer() {
    stopTimer();
    remaining = BREW_SECONDS;
    render();
    setStatus('bereit');
  }

  startBtn.addEventListener('click', startTimer);
  resetBtn.addEventListener('click', resetTimer);

  render();
})();
