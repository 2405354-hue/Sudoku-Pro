// =====================================
// CLASSIC SUDOKU TIMER
// =====================================

function startTimer() {

    clearInterval(timerInterval);

    seconds = 0;
    gameFinished = false;
    gamePaused = false;

    remainingTime = 0;

    document.getElementById("timer").innerText =
        "⏱️ Time: 00:00";

    document.body.classList.remove("game-paused");

    const overlay = document.getElementById("pauseOverlay");

    if (overlay) {
        overlay.classList.remove("show");
    }

    const pauseBtn = document.getElementById("pauseBtn");

    if (pauseBtn) {
        pauseBtn.textContent = "⏸️ Pause";
        pauseBtn.disabled = false;
    }

    timerInterval = setInterval(() => {

        if (gameFinished || gamePaused) return;

        seconds++;

        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        document.getElementById("timer").innerText =
            `⏱️ Time: ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    }, 1000);
}


// =====================================
// TIME CHALLENGE COUNTDOWN TIMER
// =====================================

function startChallengeTimer(timeLimit) {

    clearInterval(timerInterval);

    seconds = 0;
    remainingTime = timeLimit;

    gameFinished = false;
    gamePaused = false;

    document.body.classList.remove("game-paused");

    const overlay = document.getElementById("pauseOverlay");

    if (overlay) overlay.classList.remove("show");

    const challengeTimer = document.getElementById("challengeTimer");

    if (challengeTimer) {
        challengeTimer.classList.remove("timer-warning", "timer-critical");
    }

    updateChallengeTimerDisplay();

    timerInterval = setInterval(() => {

        if (gameFinished || gamePaused) return;

        seconds++;
        remainingTime--;

        updateChallengeTimerDisplay();

        if (remainingTime <= 0) {

            remainingTime = 0;

            clearInterval(timerInterval);

            gameFinished = true;

            if (typeof handleChallengeTimeout === "function") {
                handleChallengeTimeout();
            }

        }

    }, 1000);
}


function updateChallengeTimerDisplay() {

    const mins = Math.floor(remainingTime / 60);
    const secs = remainingTime % 60;

    const formattedTime =
        `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    const challengeTimer =
        document.getElementById("challengeTimer");

    if (!challengeTimer) return;

    challengeTimer.textContent = `⏱️ ${formattedTime}`;

    challengeTimer.classList.remove(
        "timer-warning",
        "timer-critical"
    );

    if (remainingTime <= 30) {

        challengeTimer.classList.add("timer-critical");

    } else if (remainingTime <= 60) {

        challengeTimer.classList.add("timer-warning");

    }
}