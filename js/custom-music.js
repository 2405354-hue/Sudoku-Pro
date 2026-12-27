// ========================================
// SUDOKU PRO - PERSONAL MUSIC LIBRARY
// ========================================

let isCustomMusicMode = false;
let customMusicTracks = [];
let customCurrentIndex = -1;
let currentCustomURL = null;

const MUSIC_DB_NAME = "SudokuProMusic";
const MUSIC_STORE_NAME = "songs";

const defaultLoadTrack = window.loadTrack;
const defaultNextTrack = window.nextTrack;
const defaultPreviousTrack = window.previousTrack;


// ========================================
// INDEXEDDB STORAGE
// ========================================

function openMusicDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(MUSIC_DB_NAME, 1);

        request.onupgradeneeded = function () {

            const db = request.result;

            if (!db.objectStoreNames.contains(MUSIC_STORE_NAME)) {

                db.createObjectStore(MUSIC_STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });

            }

        };

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

    });

}


// Save uploaded songs.

async function saveCustomSong(file) {

    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(MUSIC_STORE_NAME);

        const request = store.add({
            name: file.name.replace(/\.[^/.]+$/, ""),
            file: file,
            type: file.type,
            size: file.size,
            addedAt: Date.now()
        });

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

    });

}


// Get all saved songs.

async function getCustomSongs() {

    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readonly"
        );

        const store = transaction.objectStore(MUSIC_STORE_NAME);

        const request = store.getAll();

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

    });

}


// Delete a song from storage.

async function deleteCustomSong(id) {

    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(MUSIC_STORE_NAME);

        const request = store.delete(id);

        request.onsuccess = function () {
            resolve();
        };

        request.onerror = function () {
            reject(request.error);
        };

    });

}


// ========================================
// UPLOAD SONGS
// ========================================

document.getElementById("customSongInput")
    .addEventListener("change", async function () {

        const files = Array.from(this.files);

        if (files.length === 0) {
            return;
        }

        musicStatus.textContent = "Adding your songs...";

        try {

            for (const file of files) {

                if (!file.type.startsWith("audio/")) {
                    continue;
                }

                await saveCustomSong(file);

            }

            await loadCustomLibrary();

            musicStatus.textContent =
                "🎉 Your songs have been added!";

        } catch (error) {

            console.error(error);

            musicStatus.textContent =
                "Unable to save songs. Check browser storage.";

        }

        this.value = "";

    });


// ========================================
// LOAD PERSONAL LIBRARY
// ========================================

async function loadCustomLibrary() {

    customMusicTracks = await getCustomSongs();

    renderCustomPlaylist();

}


// ========================================
// DISPLAY PERSONAL PLAYLIST
// ========================================

function renderCustomPlaylist() {

    const container = document.getElementById("customSongList");

    container.innerHTML = "";

    if (customMusicTracks.length === 0) {

        container.innerHTML =
            "<p>No songs added yet. Upload your favourite music! 🎵</p>";

        return;
    }

    customMusicTracks.forEach((song, index) => {

        const item = document.createElement("div");

        item.className = "custom-song";

        if (index === customCurrentIndex && isCustomMusicMode) {
            item.classList.add("active-song");
        }

        const name = document.createElement("span");

        name.textContent = "🎵 " + song.name;

        name.className = "custom-song-name";

        name.addEventListener("click", function () {
            switchMusicSource("personal");
            playCustomTrack(index);
        });

        const playButton = document.createElement("button");

        playButton.textContent = "▶️";

        playButton.title = "Play song";

        playButton.addEventListener("click", function () {
            switchMusicSource("personal");
            playCustomTrack(index);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "✖";

        deleteButton.title = "Remove song";

        deleteButton.addEventListener("click", function () {
            removeCustomSong(song.id);
        });

        item.appendChild(name);
        item.appendChild(playButton);
        item.appendChild(deleteButton);

        container.appendChild(item);

    });

}


// ========================================
// SWITCH PLAYLIST
// ========================================

function switchMusicSource(source) {

        const personalMusic = document.getElementById("personalMusic");
        const musicSource = document.getElementById("musicSource");

        // Show Personal Music Library only when selected.
        if (source === "custom" || source === "personal") {
            personalMusic.classList.add("show");

            if (musicSource.value !== "custom") {
                musicSource.value = "custom";
            }

        } else {
            personalMusic.classList.remove("show");
        }

    const wasPlaying = !musicPlayer.paused;

    musicPlayer.pause();

    if (currentCustomURL) {
        URL.revokeObjectURL(currentCustomURL);
        currentCustomURL = null;
    }

    if (source === "default") {

        isCustomMusicMode = false;

        customCurrentIndex = -1;

        defaultLoadTrack(0);

        renderCustomPlaylist();

        musicStatus.textContent = "🎵 Default playlist selected.";

        // Resume only if music was playing before switching.
        if (wasPlaying) {
            musicPlayer.play().catch(error => {
                console.error("Default music playback failed:", error);
            });
        }

        return;
    }

    isCustomMusicMode = true;

    if (customMusicTracks.length === 0) {

        customCurrentIndex = -1;

        musicPlayer.removeAttribute("src");
        musicPlayer.load();

        trackName.textContent = "🎧 My Music Library";

        musicStatus.textContent =
            "Upload your favourite songs to get started!";

        renderCustomPlaylist();

        return;
    }

    // Always load the selected personal song.
    if (
        customCurrentIndex < 0 ||
        customCurrentIndex >= customMusicTracks.length
    ) {
        customCurrentIndex = 0;
    }

    const song = customMusicTracks[customCurrentIndex];

    currentCustomURL = URL.createObjectURL(song.file);

    musicPlayer.src = currentCustomURL;

    trackName.textContent = "🎵 " + song.name;

    musicPlayer.load();

    renderCustomPlaylist();

    musicStatus.textContent = "🎧 Personal playlist selected.";

    // Resume only if music was already playing.
    if (wasPlaying) {
        musicPlayer.play().catch(error => {
            console.error("Personal music playback failed:", error);
        });
    }
}


// ========================================
// PLAY PERSONAL SONG
// ========================================

async function playCustomTrack(index) {

    if (index < 0 || index >= customMusicTracks.length) {
        return;
    }

    isCustomMusicMode = true;

    document.getElementById("musicSource").value = "custom";

    document.getElementById("personalMusic").classList.add("show");

    musicPlayer.pause();

    if (currentCustomURL) {
        URL.revokeObjectURL(currentCustomURL);
    }

    customCurrentIndex = index;

    const song = customMusicTracks[index];

    currentCustomURL = URL.createObjectURL(song.file);

    musicPlayer.src = currentCustomURL;

    trackName.textContent = "🎵 " + song.name;

    musicPlayer.load();

    renderCustomPlaylist();

    try {

        musicStatus.textContent = "Loading your song...";

        await musicPlayer.play();

        musicStatus.textContent =
            "🎶 Now playing: " + song.name;

    } catch (error) {

        console.error(error);

        musicStatus.textContent =
            "Press Play to listen to " + song.name;

    }

}


// ========================================
// NEXT AND PREVIOUS
// ========================================

window.nextTrack = function () {

    if (!isCustomMusicMode) {
        return defaultNextTrack();
    }

    if (customMusicTracks.length === 0) {
        return;
    }

    const nextIndex =
        (customCurrentIndex + 1) % customMusicTracks.length;

    playCustomTrack(nextIndex);

};


window.previousTrack = function () {

    if (!isCustomMusicMode) {
        return defaultPreviousTrack();
    }

    if (customMusicTracks.length === 0) {
        return;
    }

    const previousIndex =
        (customCurrentIndex - 1 + customMusicTracks.length)
        % customMusicTracks.length;

    playCustomTrack(previousIndex);

};


// ========================================
// REMOVE PERSONAL SONG
// ========================================

async function removeCustomSong(id) {

    const index = customMusicTracks.findIndex(
        song => song.id === id
    );

    if (index === -1) {
        return;
    }

    if (index === customCurrentIndex && isCustomMusicMode) {

        musicPlayer.pause();

        musicPlayer.removeAttribute("src");

        musicPlayer.load();

        if (currentCustomURL) {
            URL.revokeObjectURL(currentCustomURL);
            currentCustomURL = null;
        }

        customCurrentIndex = -1;

        trackName.textContent = "🎧 My Music Library";

    }

    await deleteCustomSong(id);

    await loadCustomLibrary();

    if (isCustomMusicMode && customMusicTracks.length > 0) {

        customCurrentIndex = -1;

    }

    musicStatus.textContent =
        "Song removed from your library.";

}


// ========================================
// MUSIC STATUS
// ========================================

musicPlayer.addEventListener("play", function () {

    if (isCustomMusicMode && customCurrentIndex !== -1) {

        musicStatus.textContent =
            "🎶 Now playing: " +
            customMusicTracks[customCurrentIndex].name;

    }

});


// ========================================
// INITIALIZE
// ========================================

loadCustomLibrary().catch(error => {

    console.error("Music library initialization failed:", error);

    musicStatus.textContent =
        "Unable to load your personal music library.";

});