let startTime = 0, elapsedTime = 0, timerInterval;
let laps = [];

function updateDisplay() {
    let time = elapsedTime;
    let hours = Math.floor((time / (1000 * 60 * 60))).toString().padStart(2, '0');
    let minutes = Math.floor((time / (1000 * 60)) % 60).toString().padStart(2, '0');
    let seconds = Math.floor((time / 1000) % 60).toString().padStart(2, '0');
    let milliseconds = Math.floor((time % 1000) / 10).toString().padStart(2, '0');
    document.getElementById('display').textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function () {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
    document.getElementById('start').disabled = true;
    document.getElementById('stop').disabled = false;
}

function stopTimer() {
    clearInterval(timerInterval);
    document.getElementById('start').disabled = false;
    document.getElementById('stop').disabled = true;
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay();
    laps = [];
    document.getElementById('laps').innerHTML = '';
    document.getElementById('start').disabled = false;
    document.getElementById('stop').disabled = false;
}

function recordLap() {
    if (timerInterval) {
        laps.push(document.getElementById('display').textContent);
        let lapList = laps.map((lap, i) => `<li>Lap ${i+1}: ${lap}</li>`).join('');
        document.getElementById('laps').innerHTML = lapList;
    }
}

// Button active effect: toggles "active" class on mouse/touch
document.querySelectorAll('.controls button').forEach(btn => {
    btn.addEventListener('mousedown', () => btn.classList.add('active'));
    btn.addEventListener('mouseup', () => btn.classList.remove('active'));
    btn.addEventListener('mouseleave', () => btn.classList.remove('active'));
    btn.addEventListener('touchstart', () => btn.classList.add('active'));
    btn.addEventListener('touchend', () => btn.classList.remove('active'));
});

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('stop').addEventListener('click', stopTimer);
document.getElementById('reset').addEventListener('click', resetTimer);
document.getElementById('lap').addEventListener('click', recordLap);

document.getElementById('stop').disabled = true;
updateDisplay();
