# 🔥 Sudoku Pro Reloaded

A modern, interactive Sudoku web application built using HTML, CSS, and JavaScript. Enjoy classic Sudoku gameplay, timed challenges, customizable themes, background music, smart hints, pencil notes, and detailed game statistics.

---

## 🎮 Project Overview

Sudoku Pro Reloaded is designed to provide an enjoyable and customizable Sudoku experience.

Whether you want to solve puzzles at your own pace or challenge yourself against the clock, the application offers multiple gameplay features with a modern interface and animated themes.

## ✨ Features

### 1. 🎯 Game Modes

**Classic Sudoku**
- Play Sudoku at your own pace.
- Choose between three difficulty levels.
- Start a new game whenever you want.
- Track your completion time.

**Time Challenge**
- Complete Sudoku puzzles within a time limit.
- Three difficulty levels:
  - 🟢 Easy — 5 Minutes
  - 🟡 Medium — 10 Minutes
  - 🔴 Hard — 15 Minutes
- Track challenge records and performance.
- Restart challenges whenever needed.

### 2. 🎨 Customizable Themes

Choose from four visually distinct themes:

| Theme | Description |
|---|---|
| 💜 Purple Dream | Elegant purple gradients |
| 🌙 Dark Mode | Black background with golden accents |
| ☀️ Light Mode | Clean and bright interface |
| 🌊 Ocean Blue | Fresh ocean-inspired colours |

- Smooth background animations.
- Theme-aware buttons and controls.
- Consistent colours across game components.
- Theme preference saved using Local Storage.

### 3. 🎵 Music Player

Enjoy background music while solving puzzles.

**Default Music**
- Play and pause music.
- Previous and next track controls.
- Loop mode.
- Mute and unmute.
- Adjustable volume.

**Personal Music Library**
- Add your own audio files.
- Select and play uploaded songs.
- Manage your personal music collection.

### 4. ✏️ Pencil Notes

- Enter candidate numbers inside Sudoku cells.
- Toggle Notes Mode ON/OFF.
- Clear notes when necessary.
- Display multiple candidate numbers in a cell.

### 5. 💡 Smart Hint System

- Get assistance when you're stuck.
- Receive a suggested number.
- View the solving technique.
- Read an explanation of the hint.
- Limited hints encourage independent problem-solving.

### 6. ⏸️ Pause System

- Pause an active game.
- Resume gameplay.
- Restart the current game.
- Return to the main menu.

### 7. 📊 Statistics Dashboard

Track your Sudoku performance through a statistics dashboard.

Information includes:
- Total games played.
- Total games won.
- Win percentage.
- Average completion time.
- Best completion time.

Challenge mode also tracks difficulty-specific records and performance.

### 8. 🏆 Victory System

- Victory notification after completing a puzzle.
- Completion time display.
- Personal best notification.
- Separate challenge victory and game-over screens.
- Animated confetti effects.

### 9. ❤️ Lives System

- Three lives per game.
- Track mistakes during gameplay.
- Adds an extra layer of challenge.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling, layouts and animations |
| JavaScript | Game logic and interactivity |
| Local Storage | Saving preferences and statistics |
| HTML Audio API | Background music playback |
| File API | Loading personal music files |

---

## 📂 Project Structure

```text
Sudoku-Pro-Reloaded/
│
├── index.html
│
├── style/
│   ├── base.css
│   ├── layout.css
│   ├── controls.css
│   ├── sudoku.css
│   ├── modals.css
│   ├── themes.css
│   ├── music.css
│   └── personal-music.css
│
├── js/
│   ├── state.js
│   ├── timer.js
│   ├── pause.js
│   ├── music.js
│   ├── custom-music.js
│   ├── confetti.js
│   ├── themes.js
│   ├── statistics.js
│   ├── pencil-notes.js
│   ├── sudoku.js
│   ├── hint-system.js
│   └── main.js
│
├── music/
│   ├── relaxing.mp3
│   ├── ambient.mp3
│   └── gaming.mp3
│
└── README.md
```

*Note: Update the folder structure if your actual project contains additional files or different music filenames.*

---

## 🚀 Installation and Setup

Follow these steps to run Sudoku Pro Reloaded locally.

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd Sudoku-Pro-Reloaded
```

### Step 3: Open in VS Code

```bash
code .
```

### Step 4: Run the Application

- Open the project in Visual Studio Code.
- Install the Live Server extension if necessary.
- Right-click `index.html`.
- Select **Open with Live Server**.

Alternatively, open `index.html` directly in your browser.

---

## 🎮 How to Play

1. Open Sudoku Pro Reloaded.
2. Select your preferred theme.
3. Choose Classic Sudoku or Time Challenge.
4. Select the desired difficulty.
5. Fill the Sudoku grid according to standard Sudoku rules.
6. Use pencil notes and smart hints when needed.
7. Complete the puzzle and track your performance.

### Sudoku Rules

- Each row must contain numbers 1–9 without repetition.
- Each column must contain numbers 1–9 without repetition.
- Each 3×3 subgrid must contain numbers 1–9 without repetition.

---

## 🌐 Browser Compatibility

Designed for modern web browsers, including:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

---

## 📸 Screenshots

Screenshots of the application will be added here.

Suggested screenshots:

- Main Menu
- Classic Sudoku Gameplay
- Time Challenge Setup
- Dark Mode
- Light Mode
- Music Player
- Statistics Dashboard
- Victory Screen

---

## 🔮 Future Improvements

Potential improvements for future versions:

- Additional Sudoku themes.
- More difficulty levels.
- Daily Sudoku challenges.
- Sudoku leaderboard.
- Sound effects.
- Improved mobile responsiveness.
- More advanced solving techniques.
- Additional statistics and achievements.

---

## 👨‍💻 Developer

**Kamala Prasad Tripathy**

B.Tech Student | KIIT

---

## 📜 License

This project is available for educational and personal use.

---

## ⭐ Support

If you enjoy Sudoku Pro Reloaded, consider giving the repository a star on GitHub!

**Happy Solving! 🧩🔥**