// Sudoku generation, board rendering, validation, and best-time functions
    function generateFullBoard() {
        solution = Array(9).fill().map(() => Array(9).fill(0));

        function isValid(board, row, col, num) {
            for (let i = 0; i < 9; i++) {
                if (board[row][i] === num || board[i][col] === num)
                    return false;
            }

            let boxRow = Math.floor(row / 3) * 3;
            let boxCol = Math.floor(col / 3) * 3;

            for (let r = 0; r < 3; r++)
                for (let c = 0; c < 3; c++)
                    if (board[boxRow + r][boxCol + c] === num)
                        return false;

            return true;
        }

        function fillBoard(board) {
            for (let row = 0; row < 9; row++) {
                for (let col = 0; col < 9; col++) {
                    if (board[row][col] === 0) {
                        let nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
                        for (let num of nums) {
                            if (isValid(board, row, col, num)) {
                                board[row][col] = num;
                                if (fillBoard(board))
                                    return true;
                                board[row][col] = 0;
                            }
                        }
                        return false;
                    }
                }
            }
            return true;
        }

        fillBoard(solution);
    }
function isSafe(board, row, col, num) {

    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) return false;
        if (board[i][col] === num) return false;
    }

    let boxRow = Math.floor(row / 3) * 3;
    let boxCol = Math.floor(col / 3) * 3;

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (board[boxRow + r][boxCol + c] === num)
                return false;
        }
    }

    return true;
}

function countSolutions(board) {

    let bestRow = -1;
    let bestCol = -1;
    let minChoices = 10;

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {

            if (board[row][col] === "") {

                let choices = 0;

                for (let num = 1; num <= 9; num++) {
                    if (isSafe(board, row, col, num))
                        choices++;
                }

                if (choices === 0)
                    return 0;

                if (choices < minChoices) {
                    minChoices = choices;
                    bestRow = row;
                    bestCol = col;
                }
            }
        }
    }

    if (bestRow === -1)
        return 1;

    let total = 0;

    for (let num = 1; num <= 9; num++) {

        if (isSafe(board, bestRow, bestCol, num)) {

            board[bestRow][bestCol] = num;

            total += countSolutions(board);

            if (total > 1) {
                board[bestRow][bestCol] = "";
                return total;
            }

            board[bestRow][bestCol] = "";
        }
    }

    return total;
}
    function removeCells(difficulty) {

    let puzzle = solution.map(row => row.slice());

    let cells = [];

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            cells.push({row,col});
        }
    }

    cells.sort(() => Math.random() - 0.5);

    let removed = 0;

    for (let cell of cells) {

        if (removed >= difficulty)
            break;

        let row = cell.row;
        let col = cell.col;

        let backup = puzzle[row][col];

        puzzle[row][col] = "";

        let copy = puzzle.map(r => r.slice());

        if (countSolutions(copy) !== 1) {

            puzzle[row][col] = backup;

        } else {

            removed++;

        }

    }

    return puzzle;

}

// Detect duplicate numbers in rows, columns and 3x3 boxes.
function refreshDuplicateHighlights() {

    const inputs = document.querySelectorAll("#sudoku input");

    inputs.forEach(input => {
        input.classList.remove("duplicate-cell");
    });

    for (let i = 0; i < inputs.length; i++) {

        const first = inputs[i];

        if (first.value === "") continue;

        const row1 = Number(first.dataset.row);
        const col1 = Number(first.dataset.col);

        for (let j = i + 1; j < inputs.length; j++) {

            const second = inputs[j];

            if (second.value === "" ||
                first.value !== second.value) continue;

            const row2 = Number(second.dataset.row);
            const col2 = Number(second.dataset.col);

            const sameRow = row1 === row2;
            const sameColumn = col1 === col2;

            const sameBox =
                Math.floor(row1 / 3) === Math.floor(row2 / 3) &&
                Math.floor(col1 / 3) === Math.floor(col2 / 3);

            if (sameRow || sameColumn || sameBox) {
                first.classList.add("duplicate-cell");
                second.classList.add("duplicate-cell");
            }
        }
    }
}

// Number Completion Tracker

let selectedSudokuCell = null;

function updateNumberTracker() {

    const inputs = document.querySelectorAll("#sudoku input");

    for (let num = 1; num <= 9; num++) {

        let count = 0;

        inputs.forEach(input => {
            if (Number(input.value) === num) {
                count++;
            }
        });

        const tracker = document.querySelector(
            `.number-progress[data-number="${num}"]`
        );

        if (tracker) {

            const remaining = 9 - count;

            tracker.querySelector("span").textContent = remaining;

            tracker.classList.toggle("completed", remaining === 0);
        }
    }
}

function highlightTrackedNumber(number) {

    selectedTrackerNumber = number;

    document.querySelectorAll("#sudoku input").forEach(input => {

        input.classList.remove("tracker-highlight");

        if (Number(input.value) === number) {
            input.classList.add("tracker-highlight");
        }

    });

    document.querySelectorAll(".number-progress").forEach(card => {

        card.classList.toggle(
            "active",
            Number(card.dataset.number) === number
        );

    });
}

function initializeNumberTracker() {

    document.querySelectorAll(".number-progress").forEach(card => {

        card.addEventListener("click", function () {

            const number = Number(this.dataset.number);

            enterTrackerNumber(number);

        });

    });

}

function enterTrackerNumber(number) {

    const input = selectedSudokuCell;

    if (!input || input.classList.contains("fixed") || gamePaused || gameFinished) {
        return;
    }

    if (input.value !== "") {
        return;
    }

    input.value = number;

    input.dispatchEvent(new Event("input", {
        bubbles: true
    }));

}

    function drawBoard(puzzle) {
        const container = document.getElementById("sudoku");
        container.innerHTML = "";
        resetPencilMode();

        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                let cell = document.createElement("div");
                cell.classList.add("sudoku-cell");

                let input = document.createElement("input");
                // Prevent the mobile keyboard from opening
                if (window.matchMedia("(pointer: coarse)").matches) {
                    input.readOnly = true;
                    input.inputMode = "none";
                }
                input.maxLength = 1;

                let notes = document.createElement("div");
                notes.classList.add("cell-notes");

                for (let i = 1; i <= 9; i++) {

                    let note = document.createElement("span");

                    notes.appendChild(note);

                }

                cell.appendChild(input);
                cell.appendChild(notes);

                if (puzzle[row][col] !== "") {
                    input.value = puzzle[row][col];
                    input.readOnly = true;
                    input.classList.add("fixed");
                }

                input.dataset.row = row;
                input.dataset.col = col;

            input.addEventListener("focus",function(){

                selectedSudokuCell = this;

                highlightCells(this);

            });

    input.addEventListener("keydown", function (e) {

    if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) {

        e.preventDefault();

        let row = parseInt(this.dataset.row);
        let col = parseInt(this.dataset.col);

        switch (e.key) {
            case "ArrowUp":
                row--;
                break;

            case "ArrowDown":
                row++;
                break;

            case "ArrowLeft":
                col--;
                break;

            case "ArrowRight":
                col++;
                break;
        }

        if (row >= 0 && row < 9 && col >= 0 && col < 9) {

            const next = document.querySelector(
                `input[data-row="${row}"][data-col="${col}"]`
            );

            if (next)
                next.focus();
        }

        return;
    }

    if (!this.readOnly && /^[1-9]$/.test(e.key)) {
        this.value = "";
    }

}); 

    input.addEventListener("input", function () {

        if (gamePaused || gameFinished) {
            this.value = "";
            return;
        }

        this.value = this.value.replace(/[^1-9]/g, "");

        if (this.value !== "") {
        
            let row = Number(this.dataset.row);
            let col = Number(this.dataset.col);

            const enteredNumber = Number(this.value);

            // Check for duplicate numbers.
            refreshDuplicateHighlights();

            if (enteredNumber !== solution[row][col]) {

                // Show a red error highlight.
                this.classList.add("wrong-cell");

                lives--;

                document.getElementById("lives").innerHTML =
                    "❤️".repeat(lives) + "🤍".repeat(3 - lives);

                const wrongValue = this.value;

                setTimeout(() => {

                    if (this.value === wrongValue) {
                        this.value = "";
                    }

                    this.classList.remove("wrong-cell");

                    refreshDuplicateHighlights();

                }, 450);

                if (lives === 0) {

                    gameFinished = true;

                    clearInterval(timerInterval);

                    if (currentGameMode === "challenge") {

                        hideChallengePauseButton();

                        document.getElementById("challengeGameOverTitle").textContent =
                            "💀 Game Over!";

                        document.getElementById("challengeGameOverMessage").textContent =
                            "You ran out of lives! Better luck next time.";

                        const finalTime = document.getElementById("challengeFinalTime");

                        if (finalTime) {
                            finalTime.textContent = formatChallengeTime(seconds);
                        }

                        document.getElementById("challengeGameOverModal").classList.add("show");

                    } else {

                        alert("💀 Game Over!");

                    }

                    return;
                
                }

            } else {

                clearCellNotes(this);

                removePeerNotes(row, col, enteredNumber);

                refreshDuplicateHighlights();

                updateNumberTracker();

            }
        }

        checkWin();

    });

                container.appendChild(cell);
            }
        }

        initializeNumberTracker();
        updateNumberTracker();

    }

function highlightCells(selectedInput) {

    const inputs = document.querySelectorAll("#sudoku input");

    inputs.forEach(cell => {
        cell.classList.remove("selected", "highlight", "same-number");
    });

    const row = Number(selectedInput.dataset.row);
    const col = Number(selectedInput.dataset.col);

    inputs.forEach(cell => {

        const r = Number(cell.dataset.row);
        const c = Number(cell.dataset.col);

        const sameRow = r === row;
        const sameColumn = c === col;

        const sameBox =
            Math.floor(r / 3) === Math.floor(row / 3) &&
            Math.floor(c / 3) === Math.floor(col / 3);

        if (sameRow || sameColumn || sameBox) {
            cell.classList.add("highlight");
        }

        if (
            selectedInput.value !== "" &&
            cell.value === selectedInput.value
        ) {
            cell.classList.add("same-number");
        }

    });

    selectedInput.classList.add("selected");

    refreshDuplicateHighlights();
}

function checkWin() {

    if (gameFinished) {
        return;
    }

    const inputs = document.querySelectorAll("#sudoku input");

    for (const input of inputs) {

        const row = Number(input.dataset.row);
        const col = Number(input.dataset.col);

        if (
            input.value === "" ||
            Number(input.value) !== solution[row][col]
        ) {
            return;
        }
    }

    // Stop the game timer.
    gameFinished = true;
    clearInterval(timerInterval);

    // Update statistics exactly once.
    const stats = getStatistics();

    stats.gamesWon++;
    stats.totalCompletionSeconds += seconds;

    saveStatistics(stats);

    // Calculate completion time.
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    const currentTime =
        `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    // Update the Statistics Dashboard.
    updateStatisticsDisplay();

    // ========================================
    // TIME CHALLENGE VICTORY
    // ========================================

    if (currentGameMode === "challenge") {

        recordChallengeWin(challengeDifficulty, seconds);

        const isNewChallengeRecord =
            saveChallengeBestTime(challengeDifficulty, seconds);

        updateChallengeRecords();

        document.getElementById("challengeRecordMessage").textContent =
            isNewChallengeRecord
                ? "🏆 NEW CHALLENGE PERSONAL BEST!"
                : "🎉 Great job! Keep improving!";

        const remainingMins = Math.floor(remainingTime / 60);
        const remainingSecs = remainingTime % 60;

        const remainingFormatted =
            `${String(remainingMins).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")}`;

        document.getElementById("challengeCompletionTime").textContent =
            currentTime;

        document.getElementById("challengeRemainingTime").textContent =
            remainingFormatted;

        document.getElementById("challengeCompletedDifficulty").textContent =
            challengeDifficulty.charAt(0).toUpperCase() +
            challengeDifficulty.slice(1);

        document.getElementById("challengeVictoryModal").classList.add("show");

        hideChallengePauseButton();

        launchConfetti();

        return;
    }

    // ========================================
    // CLASSIC SUDOKU VICTORY
    // ========================================

    const difficulty =
        document.getElementById("difficulty").value;

    const storageKey = "best_" + difficulty;
    const previousBest = localStorage.getItem(storageKey);

    let isNewRecord = false;

    if (previousBest === null) {

        isNewRecord = true;

    } else {

        const parts = previousBest.split(":");

        const previousSeconds =
            Number(parts[0]) * 60 + Number(parts[1]);

        if (seconds < previousSeconds) {
            isNewRecord = true;
        }
    }

    // Save a new personal best.
    if (isNewRecord) {
        localStorage.setItem(storageKey, currentTime);
    }

    loadBestTime();

    // Display Classic victory.
    document.getElementById("victoryTime").textContent =
        currentTime;

    document.getElementById("personalBestMessage").textContent =
        isNewRecord
            ? "🏆 NEW PERSONAL BEST!"
            : "🎉 Great job! Keep improving!";

    document.getElementById("victoryModal").classList.add("show");

    // Launch confetti.
    launchConfetti();
}

        function loadBestTime(){

        let difficulty=document.getElementById("difficulty").value;

        let best=localStorage.getItem("best_"+difficulty);

        if(best==null){

            document.getElementById("bestTime").innerHTML=
            "🏆 Best Time: --:--";

        }else{

            document.getElementById("bestTime").innerHTML=
            "🏆 Best Time: "+best;

        }

    }
