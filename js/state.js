
// =====================================
// SHARED GAME STATE AND STORAGE KEYS
// =====================================

const STATISTICS_KEY = "sudokuProStatistics";
const THEME_STORAGE_KEY = "sudokuProTheme";

// Game state
let solution = [];
let timerInterval;

let seconds = 0;
let lives = 3;

let gameFinished = false;
let gamePaused = false;

// Time Challenge state
let remainingTime = 0;
let currentGameMode = "classic";
let challengeDifficulty = null;
let challengeTimeLimit = 0;