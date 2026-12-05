// =============================
// 📊 SUDOKU STATISTICS
// =============================

function getStatistics() {

    const defaultStats = {
        gamesPlayed: 0,
        gamesWon: 0,
        totalCompletionSeconds: 0
    };

    try {

        const saved = localStorage.getItem(STATISTICS_KEY);

        if (!saved) return defaultStats;

        const stats = JSON.parse(saved);

        if (
            !stats ||
            !Number.isInteger(stats.gamesPlayed) ||
            !Number.isInteger(stats.gamesWon) ||
            !Number.isFinite(stats.totalCompletionSeconds) ||
            stats.gamesPlayed < 0 ||
            stats.gamesWon < 0 ||
            stats.gamesWon > stats.gamesPlayed ||
            stats.totalCompletionSeconds < 0
        ) {
            return defaultStats;
        }

        return {
            gamesPlayed: stats.gamesPlayed,
            gamesWon: stats.gamesWon,
            totalCompletionSeconds: stats.totalCompletionSeconds
        };

    } catch (error) {

        console.error("Could not load Sudoku statistics:", error);

        return defaultStats;
    }
}


// =============================
// SAVE STATISTICS
// =============================

function saveStatistics(stats) {

    try {

        localStorage.setItem(
            STATISTICS_KEY,
            JSON.stringify(stats)
        );

        return true;

    } catch (error) {

        console.error("Statistics saving failed:", error);

        return false;
    }
}


// =============================
// OPEN STATISTICS
// =============================

function openStatistics() {

    updateStatisticsDisplay();

    const modal = document.getElementById("statisticsModal");

    if (modal) {
        modal.classList.add("show");
    }
}


// =============================
// CLOSE STATISTICS
// =============================

function closeStatistics() {

    const modal = document.getElementById("statisticsModal");

    if (modal) {
        modal.classList.remove("show");
    }
}


// =============================
// FORMAT TIME
// =============================

function formatStatisticsTime(totalSeconds) {

    const safeSeconds = Math.max(0, Math.floor(totalSeconds));

    const minutes = Math.floor(safeSeconds / 60);

    const seconds = safeSeconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0")
    );
}


// =============================
// UPDATE DASHBOARD
// =============================

function updateStatisticsDisplay() {

    const stats = getStatistics();

    const winRate = stats.gamesPlayed > 0
        ? Math.round(
            (stats.gamesWon / stats.gamesPlayed) * 100
        )
        : 0;

    const averageTime = stats.gamesWon > 0
        ? formatStatisticsTime(
            Math.round(
                stats.totalCompletionSeconds / stats.gamesWon
            )
        )
        : "--:--";

    const gamesPlayed = document.getElementById("gamesPlayed");
    const gamesWon = document.getElementById("gamesWon");
    const winRateElement = document.getElementById("winRate");
    const averageTimeElement = document.getElementById("averageTime");
    const bestTimeElement = document.getElementById("statisticsBestTime");

    if (gamesPlayed) gamesPlayed.textContent = stats.gamesPlayed;

    if (gamesWon) gamesWon.textContent = stats.gamesWon;

    if (winRateElement) {
        winRateElement.textContent = winRate + "%";
    }

    if (averageTimeElement) {
        averageTimeElement.textContent = averageTime;
    }

    if (bestTimeElement) {

        const difficultyElement = document.getElementById("difficulty");

        const difficulty = difficultyElement
            ? difficultyElement.value
            : "30";

        const bestTime = localStorage.getItem("best_" + difficulty);

        bestTimeElement.textContent = bestTime || "--:--";
    }
}


// =============================
// RESET STATISTICS
// =============================

function resetStatistics() {

    const confirmed = confirm(
        "Are you sure you want to reset all Sudoku statistics?"
    );

    if (!confirmed) return;

    const resetSuccessful = saveStatistics({
        gamesPlayed: 0,
        gamesWon: 0,
        totalCompletionSeconds: 0
    });

    if (!resetSuccessful) {

        alert("Unable to reset statistics. Please try again.");

        return;
    }

    updateStatisticsDisplay();

    alert("📊 Statistics have been reset!");
}