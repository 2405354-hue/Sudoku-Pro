// Main game startup
function startGame() {
        const stats = getStatistics();
        stats.gamesPlayed++;
        saveStatistics(stats);
    const victoryModal = document.getElementById("victoryModal");

    gamePaused = false;

document.body.classList.remove("game-paused");

const pauseOverlay = document.getElementById("pauseOverlay");

if (pauseOverlay) {
    pauseOverlay.classList.remove("show");
}

    if (victoryModal) {
        victoryModal.classList.remove("show");
    }

    document.getElementById("challengeGameOverModal")
        .classList.remove("show");

    document.getElementById("challengeVictoryModal")
        .classList.remove("show");

    if (typeof stopConfetti === "function") {
        stopConfetti();
    }

    clearInterval(timerInterval);

    lives = 3;
    resetHints();

    const livesElement = document.getElementById("lives");

    if (livesElement) {
        livesElement.innerHTML = "❤️❤️❤️";
    }

    generateFullBoard();

    const difficulty = parseInt(
        document.getElementById("difficulty").value,
        10
    );

    const puzzle = removeCells(difficulty);

    drawBoard(puzzle);

    loadBestTime();

    startTimer();
}

// Selected Game Mode
let selectedGameMode = null;


// Switch between game screens
function selectGameMode(mode) {

    selectedGameMode = mode;

    document.getElementById("modeSelection").style.display = "none";
    document.getElementById("classicPage").style.display = "none";
    document.getElementById("challengeSetup").style.display = "none";

    if (mode === "classic") {

        currentGameMode = "classic";

        document.getElementById("classicPage").style.display = "block";

        document.getElementById("controls").style.display = "flex";
        document.getElementById("timer").style.display = "block";
        document.getElementById("bestTime").style.display = "block";

        document.getElementById("challengeHeader").style.display = "none";
        document.getElementById("challengeControls").style.display = "none";

        startGame();

    }

    else if (mode === "challenge") {

        currentGameMode = "challenge";

        document.getElementById("challengeSetup").style.display = "block";

        updateChallengeRecords();

    }
}


// Return to Home Screen
function backToModeSelection() {

    clearInterval(timerInterval);

    gamePaused = false;

    document.body.classList.remove("game-paused");

    document.getElementById("classicPage").style.display = "none";
    document.getElementById("challengeSetup").style.display = "none";
    document.getElementById("challengeHeader").style.display = "none";
    document.getElementById("challengeControls").style.display = "none";
    document.getElementById("timer").style.display = "block";
    document.getElementById("bestTime").style.display = "block";
    document.getElementById("controls").style.display = "flex";
    document.getElementById("modeSelection").style.display = "block";

}

function startTimeChallenge(difficulty) {

    currentGameMode = "challenge";
    challengeDifficulty = difficulty;

    const timeLimits = {
        easy: 5 * 60,
        medium: 10 * 60,
        hard: 15 * 60
    };

    const difficultyValues = {
        easy: 30,
        medium: 40,
        hard: 50
    };

    challengeTimeLimit = timeLimits[difficulty];

    clearInterval(timerInterval);

    gamePaused = false;
    gameFinished = false;
    seconds = 0;
    remainingTime = challengeTimeLimit;
    lives = 3;

    document.getElementById("modeSelection").style.display = "none";
    document.getElementById("challengeSetup").style.display = "none";
    document.getElementById("classicPage").style.display = "block";

    document.getElementById("controls").style.display = "none";
    document.getElementById("timer").style.display = "none";
    document.getElementById("bestTime").style.display = "none";

    document.getElementById("challengeHeader").style.display = "block";
    document.getElementById("challengeControls").style.display = "flex";
    document.getElementById("challengePauseBtn").style.display = "inline-block";

    document.getElementById("challengeDifficultyLabel").textContent =
        "Difficulty: " + difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

    document.getElementById("challengeGameOverModal").classList.remove("show");
    document.getElementById("challengeVictoryModal").classList.remove("show");
    document.getElementById("victoryModal").classList.remove("show");

    if (typeof stopConfetti === "function") {
        stopConfetti();
    }
    
    document.getElementById("lives").innerHTML = "❤️❤️❤️";
    document.getElementById("lives").style.display = "block";

    document.getElementById("difficulty").value = difficultyValues[difficulty];

    gamePaused = false;
    document.body.classList.remove("game-paused");

    const pauseOverlay = document.getElementById("pauseOverlay");
    if (pauseOverlay) pauseOverlay.classList.remove("show");

    const stats = getStatistics();
    stats.gamesPlayed++;
    saveStatistics(stats);

    recordChallengeAttempt(difficulty);

    resetHints();

    generateFullBoard();

    const puzzle = removeCells(difficultyValues[difficulty]);
    drawBoard(puzzle);

    startChallengeTimer(challengeTimeLimit);
}


function handleChallengeTimeout() {

    gameFinished = true;

    clearInterval(timerInterval);

    hideChallengePauseButton();

    const finalTime = document.getElementById("challengeFinalTime");

    if (finalTime) {
        const mins = Math.floor(challengeTimeLimit / 60);
        const secs = challengeTimeLimit % 60;

        finalTime.textContent =
            String(mins).padStart(2, "0") + ":" +
            String(secs).padStart(2, "0");
    }

    document.getElementById("challengeGameOverTitle").textContent =
        "Time's Up!";

    document.getElementById("challengeGameOverMessage").textContent =
        "Better luck next time!";

    document.getElementById("challengeGameOverModal").classList.add("show");
}

// ========================================
// TIME CHALLENGE PERSONAL RECORDS
// ========================================

function getChallengeBestTime(difficulty) {

    return localStorage.getItem(
        "challengeBest_" + difficulty
    );
}


function saveChallengeBestTime(difficulty, completionSeconds) {

    const previousBest = getChallengeBestTime(difficulty);

    if (previousBest !== null &&
        completionSeconds >= Number(previousBest)) {

        return false;
    }

    localStorage.setItem(
        "challengeBest_" + difficulty,
        completionSeconds
    );

    return true;
}


function formatChallengeTime(totalSeconds) {

    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}


function updateChallengeRecords() {

    const difficulties = ["easy", "medium", "hard"];

    difficulties.forEach(difficulty => {

        // Personal Best
        const bestTime = getChallengeBestTime(difficulty);

        const bestElement = document.getElementById(
            "challengeBest_" + difficulty
        );

        if (bestElement) {

            bestElement.textContent = bestTime !== null
                ? formatChallengeTime(Number(bestTime))
                : "--:--";

        }

        // Performance Statistics
        const stats = getChallengeStats(difficulty);

        const playedElement = document.getElementById(
            "challengePlayed_" + difficulty
        );

        const wonElement = document.getElementById(
            "challengeWon_" + difficulty
        );

        const rateElement = document.getElementById(
            "challengeRate_" + difficulty
        );

        const averageElement = document.getElementById(
            "challengeAverage_" + difficulty
        );

        const winRate = stats.played > 0
            ? Math.round((stats.won / stats.played) * 100)
            : 0;

        const averageTime = stats.won > 0
            ? formatChallengeTime(
                Math.round(stats.totalCompletionSeconds / stats.won)
            )
            : "--:--";

        if (playedElement) playedElement.textContent = stats.played;

        if (wonElement) wonElement.textContent = stats.won;

        if (rateElement) rateElement.textContent = winRate + "%";

        if (averageElement) averageElement.textContent = averageTime;

    });
}

// ========================================
// CHALLENGE PERFORMANCE STATISTICS
// ========================================

function getChallengeStats(difficulty) {

    const defaultStats = {
        played: 0,
        won: 0,
        totalCompletionSeconds: 0
    };

    try {

        const saved = localStorage.getItem(
            "challengeStats_" + difficulty
        );

        if (!saved) return defaultStats;

        const stats = JSON.parse(saved);

        if (
            !stats ||
            !Number.isInteger(stats.played) ||
            !Number.isInteger(stats.won) ||
            !Number.isFinite(stats.totalCompletionSeconds) ||
            stats.played < 0 ||
            stats.won < 0 ||
            stats.won > stats.played ||
            stats.totalCompletionSeconds < 0
        ) {
            return defaultStats;
        }

        return stats;

    } catch (error) {

        console.error("Challenge statistics error:", error);

        return defaultStats;
    }
}


function saveChallengeStats(difficulty, stats) {

    localStorage.setItem(
        "challengeStats_" + difficulty,
        JSON.stringify(stats)
    );

}


function recordChallengeAttempt(difficulty) {

    const stats = getChallengeStats(difficulty);

    stats.played++;

    saveChallengeStats(difficulty, stats);

    updateChallengeRecords();
}


function recordChallengeWin(difficulty, completionSeconds) {

    const stats = getChallengeStats(difficulty);

    stats.won++;

    stats.totalCompletionSeconds += completionSeconds;

    saveChallengeStats(difficulty, stats);

    updateChallengeRecords();
}

// ========================================
// RESET TIME CHALLENGE RECORDS
// ========================================

function resetChallengeRecords() {

    const confirmReset = confirm(
        "Are you sure you want to reset ALL Time Challenge records?\n\n" +
        "This will clear:\n" +
        "🏆 Best Times\n" +
        "🎮 Games Played\n" +
        "🥇 Games Won\n" +
        "📊 Win Rates\n" +
        "⏱️ Average Times\n\n" +
        "This action cannot be undone."
    );

    if (!confirmReset) return;

    const difficulties = ["easy", "medium", "hard"];

    difficulties.forEach(difficulty => {

        localStorage.removeItem("challengeBest_" + difficulty);

        localStorage.removeItem("challengeStats_" + difficulty);

    });

    updateChallengeRecords();

    alert("✅ All Time Challenge records have been reset!");
}