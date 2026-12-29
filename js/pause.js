function togglePause() {

    if (gameFinished) return;

    const overlay = document.getElementById("pauseOverlay");

    if (!overlay) return;

    if (!gamePaused) {

        gamePaused = true;

        document.body.classList.add("game-paused");
        overlay.classList.add("show");

    } else {

        gamePaused = false;

        document.body.classList.remove("game-paused");
        overlay.classList.remove("show");

    }
}


function restartCurrentGame() {

    if (currentGameMode === "challenge") {
        startTimeChallenge(challengeDifficulty);
    } else {
        startGame();
    }

}


function returnToMainMenu() {

    clearInterval(timerInterval);

    gamePaused = false;
    gameFinished = true;

    document.body.classList.remove("game-paused");

    const overlay = document.getElementById("pauseOverlay");

    if (overlay) overlay.classList.remove("show");

    const pauseBtn = document.getElementById("pauseBtn");

    if (pauseBtn) pauseBtn.textContent = "⏸️ Pause";

    if (typeof stopConfetti === "function") {
        stopConfetti();
    }

    document.getElementById("classicPage").style.display = "none";
    document.getElementById("challengeSetup").style.display = "none";
    document.getElementById("modeSelection").style.display = "block";

    document.getElementById("challengeHeader").style.display = "none";
    document.getElementById("challengeControls").style.display = "none";

    document.getElementById("controls").style.display = "flex";
    document.getElementById("timer").style.display = "block";
    document.getElementById("bestTime").style.display = "block";

    document.getElementById("challengeGameOverModal").classList.remove("show");
    document.getElementById("victoryModal").classList.remove("show");
    document.getElementById("challengeVictoryModal").classList.remove("show");

}

// =====================================
// MUSIC PLAYER PAGE NAVIGATION
// =====================================

let musicPageReturnTo = "home";

function openMusicPage(source = "home") {

    musicPageReturnTo = source;

    const musicPage = document.getElementById("musicPage");
    const modeSelection = document.getElementById("modeSelection");
    const classicPage = document.getElementById("classicPage");
    const pauseOverlay = document.getElementById("pauseOverlay");

    if (source === "pause") {

        // Keep the game paused.
        gamePaused = true;

        // Hide the game and pause popup.
        classicPage.style.display = "none";
        pauseOverlay.classList.remove("show");

    } else {

        // Hide the home screen.
        modeSelection.style.display = "none";

    }

    // Show the separate Music Player page.
    musicPage.style.display = "block";
}


function closeMusicPage() {

    const musicPage = document.getElementById("musicPage");
    const modeSelection = document.getElementById("modeSelection");
    const classicPage = document.getElementById("classicPage");
    const pauseOverlay = document.getElementById("pauseOverlay");

    // Hide Music Player.
    musicPage.style.display = "none";

    if (musicPageReturnTo === "pause") {

        // Restore the paused game screen.
        classicPage.style.display = "block";

        // Show the pause popup again.
        pauseOverlay.classList.add("show");

        // Do NOT resume the timer here.
        gamePaused = true;

    } else {

        // Return to home screen.
        modeSelection.style.display = "block";

    }
}

function hideChallengePauseButton() {
    const pauseBtn = document.getElementById("challengePauseBtn");

    if (pauseBtn) {
        pauseBtn.style.display = "none";
    }
}