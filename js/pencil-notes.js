// =====================================
// SUDOKU PRO - PENCIL NOTES
// =====================================

let notesMode = false;
let selectedNotesCell = null;

// Remember the currently selected Sudoku cell.
document.addEventListener("focusin", function (event) {
    if (event.target.matches("#sudoku input")) {
        selectedNotesCell = event.target;
    }
});

// Toggle Notes Mode.
function togglePencilMode() {

    if (gamePaused || gameFinished) return;

    notesMode = !notesMode;

    const button = document.getElementById("notesModeBtn");

    if (!button) return;

    button.textContent = notesMode
        ? "✏️ Notes: ON"
        : "✏️ Notes: OFF";

    button.classList.toggle("notes-active", notesMode);
}

// Add or remove a candidate.
function togglePencilNote(input, number) {
    if (!input || input.readOnly || input.value !== "") return;
    if (gamePaused || gameFinished) return;

    const notes = input.parentElement.querySelector(".cell-notes");

    if (!notes) return;

    const note = notes.children[number - 1];

    note.textContent =
        note.textContent === "" ? number : "";
}

// Clear notes from a cell.
function clearCellNotes(input) {
    if (!input) return;

    const notes = input.parentElement.querySelector(".cell-notes");

    if (!notes) return;

    Array.from(notes.children).forEach(note => {
        note.textContent = "";
    });
}

// Clear notes from the last selected cell.
function clearSelectedNotes() {
    if (!selectedNotesCell) return;

    clearCellNotes(selectedNotesCell);
}

// Remove candidates from related cells.
function removePeerNotes(row, col, number) {
    document.querySelectorAll("#sudoku input").forEach(input => {
        const r = Number(input.dataset.row);
        const c = Number(input.dataset.col);

        const sameRow = r === row;
        const sameColumn = c === col;

        const sameBox =
            Math.floor(r / 3) === Math.floor(row / 3) &&
            Math.floor(c / 3) === Math.floor(col / 3);

        if (sameRow || sameColumn || sameBox) {
            if (input.value === "") {
                const notes =
                    input.parentElement.querySelector(".cell-notes");

                if (notes) {
                    notes.children[number - 1].textContent = "";
                }
            }
        }
    });
}

// Listen for candidate numbers even after clicking Notes ON.
document.addEventListener("keydown", function (event) {
    if (!notesMode) return;

    if (!/^[1-9]$/.test(event.key)) return;

    if (gamePaused || gameFinished) return;

    if (!selectedNotesCell || !selectedNotesCell.isConnected) return;

    if (selectedNotesCell.readOnly || selectedNotesCell.value !== "") return;

    event.preventDefault();

    togglePencilNote(selectedNotesCell, Number(event.key));
});

// Reset Notes Mode.
function resetPencilMode() {
    notesMode = false;
    selectedNotesCell = null;

    const button = document.getElementById("notesModeBtn");

    if (button) {
        button.textContent = "✏️ Notes: OFF";
        button.classList.remove("notes-active");
    }
}