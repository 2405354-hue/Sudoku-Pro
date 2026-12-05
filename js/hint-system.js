// =====================================
// SUDOKU PRO - SMART HINT SYSTEM
// =====================================

let hintsRemaining = 2;

function resetHints() {
    hintsRemaining = 2;

    document.getElementById("hintsRemaining").textContent =
        "Hints Remaining: " + hintsRemaining;

    closeHintPanel();
}

function getCurrentBoard() {
    const board = [];

    for (let row = 0; row < 9; row++) {
        board[row] = [];

        for (let col = 0; col < 9; col++) {
            const input = document.querySelector(
                `#sudoku input[data-row="${row}"][data-col="${col}"]`
            );

            board[row][col] = input.value === ""
                ? 0
                : Number(input.value);
        }
    }

    return board;
}

function getCandidates(board, row, col) {
    const candidates = [];

    for (let num = 1; num <= 9; num++) {
        let valid = true;

        for (let i = 0; i < 9; i++) {
            if (board[row][i] === num ||
                board[i][col] === num) {
                valid = false;
                break;
            }
        }

        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;

        for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
                if (board[r][c] === num) {
                    valid = false;
                }
            }
        }

        if (valid) {
            candidates.push(num);
        }
    }

    return candidates;
}

function findLogicalHint() {
    const board = getCurrentBoard();
    const candidates = Array.from({ length: 9 }, () =>
        Array.from({ length: 9 }, () => [])
    );

    // Calculate candidates for every empty cell.
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                candidates[row][col] =
                    getCandidates(board, row, col);
            }
        }
    }

    // 1. Naked Single
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (candidates[row][col].length === 1) {
                const number = candidates[row][col][0];

                return {
                    row,
                    col,
                    number,
                    technique: "Naked Single",
                    explanation:
                        `This cell has only one possible candidate: ${number}. ` +
                        `Every other number from 1 to 9 is excluded by the ` +
                        `numbers already placed in its row, column, or 3×3 box.`
                };
            }
        }
    }

    // 2. Hidden Single in a Row
    for (let row = 0; row < 9; row++) {
        for (let num = 1; num <= 9; num++) {
            const positions = [];

            for (let col = 0; col < 9; col++) {
                if (candidates[row][col].includes(num)) {
                    positions.push(col);
                }
            }

            if (positions.length === 1) {
                const col = positions[0];

                return {
                    row,
                    col,
                    number: num,
                    technique: "Hidden Single — Row",
                    explanation:
                        `In row ${row + 1}, the number ${num} has only one ` +
                        `possible position: column ${col + 1}. ` +
                        `Every other empty cell in this row is ruled out ` +
                        `because its column or 3×3 box already contains ${num}.`
                };
            }
        }
    }

    // 3. Hidden Single in a Column
    for (let col = 0; col < 9; col++) {
        for (let num = 1; num <= 9; num++) {
            const positions = [];

            for (let row = 0; row < 9; row++) {
                if (candidates[row][col].includes(num)) {
                    positions.push(row);
                }
            }

            if (positions.length === 1) {
                const row = positions[0];

                return {
                    row,
                    col,
                    number: num,
                    technique: "Hidden Single — Column",
                    explanation:
                        `In column ${col + 1}, the number ${num} has only one ` +
                        `possible position: row ${row + 1}. ` +
                        `Every other empty cell in this column is ruled out ` +
                        `because its row or 3×3 box already contains ${num}.`
                };
            }
        }
    }

    // 4. Hidden Single in a 3×3 Box
    for (let boxRow = 0; boxRow < 3; boxRow++) {
        for (let boxCol = 0; boxCol < 3; boxCol++) {
            for (let num = 1; num <= 9; num++) {
                const positions = [];

                for (let r = boxRow * 3; r < boxRow * 3 + 3; r++) {
                    for (let c = boxCol * 3; c < boxCol * 3 + 3; c++) {
                        if (candidates[r][c].includes(num)) {
                            positions.push({ row: r, col: c });
                        }
                    }
                }

                if (positions.length === 1) {
                    const position = positions[0];

                    return {
                        row: position.row,
                        col: position.col,
                        number: num,
                        technique: "Hidden Single — Box",
                        explanation:
                            `In the 3×3 box containing row ${position.row + 1}, ` +
                            `column ${position.col + 1}, the number ${num} ` +
                            `has only one possible position. The other empty ` +
                            `cells in this box are ruled out by their rows ` +
                            `or columns.`
                    };
                }
            }
        }
    }

    return null;
}

function getSmartHint() {
    if (gamePaused) {
        return;
    }

    if (hintsRemaining <= 0) {
        alert("You have used all your hints for this game!");
        return;
    }

    const hint = findLogicalHint();

    if (!hint) {
        alert(
            "No supported logical move was found using the current techniques. " +
            "Your puzzle may require more advanced techniques."
        );
        return;
    }

    hintsRemaining--;

    document.getElementById("hintsRemaining").textContent =
        "Hints Remaining: " + hintsRemaining;

    displayHint(
        hint.number,
        hint.technique,
        hint.explanation,
        hint.row,
        hint.col
    );
}

function displayHint(number, technique, explanation, row, col) {
    document.querySelectorAll("#sudoku input").forEach(input => {
        input.classList.remove("hint-highlight");
    });

    const target = document.querySelector(
        `#sudoku input[data-row="${row}"][data-col="${col}"]`
    );

    if (target && !target.readOnly) {
        target.value = number;

        clearCellNotes(target);
        removePeerNotes(row, col, number);

        updateNumberTracker();

        target.classList.add("hint-highlight");
        target.focus();

        checkWin();
    }

    document.getElementById("hintNumber").textContent =
        "Correct Number: " + number;

    document.getElementById("hintTechnique").textContent =
        "🧠 " + technique;

    document.getElementById("hintExplanation").textContent =
        explanation;

    document.getElementById("hintPanel").classList.add("show");
}

function closeHintPanel() {
    document.getElementById("hintPanel").classList.remove("show");
}