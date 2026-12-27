// =====================================
// SUDOKU PRO - MUSIC PLAYER
// =====================================

const musicPlayer = document.getElementById("backgroundMusic");
const playPauseBtn = document.getElementById("playPauseBtn");
const muteBtn = document.getElementById("muteBtn");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const trackName = document.getElementById("trackName");
const musicStatus = document.getElementById("musicStatus");
// Loop Mode: off, all, or one
let loopMode = localStorage.getItem("sudokuMusicLoopMode") || "off";

function updateLoopButton() {
    const loopBtn = document.getElementById("loopBtn");

    if (!loopBtn) return;

    if (loopMode === "off") {
        loopBtn.textContent = "➡️ Loop Off";
        loopBtn.title = "Loop is off";
    } else if (loopMode === "all") {
        loopBtn.textContent = "🔁 Loop All";
        loopBtn.title = "Repeat entire playlist";
    } else {
        loopBtn.textContent = "🔂 Loop One";
        loopBtn.title = "Repeat current song";
    }
}

function cycleLoopMode() {
    if (loopMode === "off") {
        loopMode = "all";
    } else if (loopMode === "all") {
        loopMode = "one";
    } else {
        loopMode = "off";
    }

    localStorage.setItem("sudokuMusicLoopMode", loopMode);

    updateLoopButton();
}

// Use music files that actually exist in your music folder.
const musicTracks = [
    {
        name: "Aankhon Aankhon",
        src: "music/128-Aankhon Aankhon - Bhaag Johnny 128 Kbps.mp3"
    },
    {
        name: "Allah Waariyan",
        src: "music/128-Allah Waariyan - Yaariyan 128 Kbps.mp3"
    },
    {
        name: "Dheeme Dheeme",
        src: "music/128-Dheeme Dheeme - Pati Patni Aur Woh 128 Kbps.mp3"
    },
    {
        name: "Dil Cheez Tujhe Dedi",
        src: "music/128-Dil Cheez Tujhe Dedi - Airlift 128 Kbps.mp3"
    },
    {
        name: "Hangover",
        src: "music/128-Hangover - Kick 128 Kbps.mp3"
    },
    {
        name: "Har Funn Maula",
        src: "music/128-Har Funn Maula - Koi Jaane Na 128 Kbps.mp3"
    },
    {
        name: "Nagada Sang Dhol",
        src: "music/128-Nagada Sang Dhol - Goliyon Ki Raasleela Ram Leela 128 Kbps.mp3"
    },
    {
        name: "Pata Chalgea",
        src: "music/128-Pata Chalgea - Unforgettable 128 Kbps.mp3"
    },
    {
        name: "Suit Suit",
        src: "music/128-Suit Suit - Hindi Medium 128 Kbps.mp3"
    },
    {
        name: "2 Khatole",
        src: "music/2 Khatole(KoshalWorld.Com).mp3"
    },
    {
        name: "2 Numbari",
        src: "music/2 Numbari.mp3"
    },
    {
        name: "432Hz Meditation",
        src: "music/432hz-meditation-355839.mp3"
    },
    {
        name: "8 Asle",
        src: "music/8 Asle(PagalWorld.com.tw).mp3"
    },
    {
        name: "8 Parche",
        src: "music/8 Parche Baani Sandhu 128 Kbps.mp3"
    },
    {
        name: "Aankh Marey",
        src: "music/Aankh Marey Simmba 128 Kbps.mp3"
    },
    {
        name: "Aayi Nai",
        src: "music/Aayi Nai Stree 2 320 Kbps.mp3"
    },
    {
        name: "Baby Girl",
        src: "music/Baby Girl_320(PagalWorld.com.sb).mp3"
    },
    {
        name: "Beiraada",
        src: "music/Beiraada_320(PagalWorld.com.sb).mp3"
    },
    {
        name: "Bhagatt Aadmi",
        src: "music/Bhagatt Aadmi.mp3"
    },
    {
        name: "Bole Jo Koyal",
        src: "music/Bole-Jo-Koyal-Bago-Me.mp3"
    },
    {
        name: "Born To Shine",
        src: "music/Born To Shine - Diljit Dosanjh.mp3"
    },
    {
        name: "Brown Munde",
        src: "music/Brown-Munde-AP-Dhillon-Gurinder-Gill.mp3"
    },
    {
        name: "Chalo Chalore Sainiko",
        src: "music/Chalo Chalore Sainiko God Father Hindi 128 Kbps.mp3"
    },
    {
        name: "Whoopty - Slowed Remix",
        src: "music/CJ-WHOOPTY-ERS-Remix-Slowed-Reverb-1.mp3"
    },
    {
        name: "Coca Cola",
        src: "music/Coca Cola Luka Chuppi 128 Kbps.mp3"
    },
    {
        name: "Daru Badnaam",
        src: "music/Daru Badnaam.mp3"
    },
    {
        name: "Deep Healing 432Hz",
        src: "music/deep-healing-432hz-433479.mp3"
    },
    {
        name: "Dheeme Dheeme",
        src: "music/Dheeme Dheeme.mp3"
    },
    {
        name: "Dheere Dheere",
        src: "music/Dheere Dheere Yo Yo Honey Singh 128 Kbps.mp3"
    },
    {
        name: "Dhurandhar The Revenge Mashup",
        src: "music/Dhurandhar The Revenge Movie Mashup - DJ Tejas [www.BollywoodDJsClub.com].mp3"
    },
    {
        name: "Excuses",
        src: "music/Excuses_1.mp3"
    },
    {
        name: "Fell For You",
        src: "music/Fell For You - Shubh.mp3"
    },
    {
        name: "First Class",
        src: "music/First-Class-MassTamilan.io.mp3"
    },
    {
        name: "⚡ Gaming Beats",
        src: "music/gaming.mp3"
    },
    {
        name: "Ghora",
        src: "music/Ghora_2_3.mp3"
    },
    {
        name: "Haryane Ka Jaat",
        src: "music/Haryane-Ka-Jaat(Pagal-World.Com.In).mp3"
    },
    {
        name: "Insane",
        src: "music/Insane - AP Dhillon.mp3"
    },
    {
        name: "Jaani Tera Naa",
        src: "music/Jaani Tera Naa.mp3"
    },
    {
        name: "Jeene Laga Hoon",
        src: "music/Jeene Laga Hoon Ramaiya Vastavaiya 320 Kbps.mp3"
    },
    {
        name: "Jhoome Jo Pathaan",
        src: "music/Jhoome Jo Pathaan_320(PagalWorld.com.sb).mp3"
    },
    {
        name: "Jug Jug Jeeve",
        src: "music/Jug Jug Jeeve Shiddat 320 Kbps.mp3"
    },
    {
        name: "Kabhi Jo Baadal Barse",
        src: "music/Kabhi Jo Baadal Barse Jackpot 128 Kbps.mp3"
    },
    {
        name: "Kala Chashma",
        src: "music/Kala Chashma -Full Song Baar Baar Dekho Sidharth, Katrina Badshah Prem Hardeep Kam Neha Indeep.mp3"
    },
    {
        name: "Kangana",
        src: "music/Kangana - (Raag.Fm).mp3"
    },
    {
        name: "Kissik",
        src: "music/Kissik - Pushpa 2 The Rule 320 Kbps.mp3"
    },
    {
        name: "Lagdi Lahore Di",
        src: "music/Lagdi Lahore Di Street Dancer 3d 128 Kbps.mp3"
    },
    {
        name: "London Thumakda",
        src: "music/London Thumakda Queen 128 Kbps.mp3"
    },
    {
        name: "Made In India",
        src: "music/Made In India Guru Randhawa 320 Kbps.mp3"
    },
    {
        name: "Maine Tujhko Dekha",
        src: "music/Maine Tujhko Dekha (Golmaal Again) 320 Kbps.mp3"
    },
    {
        name: "Mehndi Wale Hath",
        src: "music/Mehndi Wale Hath_320(PagalWorld.com.sb).mp3"
    },
    {
        name: "Na Ja",
        src: "music/Na Ja.mp3"
    },
    {
        name: "Nashe Si Chadh Gayi",
        src: "music/Nashe Si Chadh Gayi Befikre 128 Kbps.mp3"
    },
    {
        name: "She Move It Like",
        src: "music/new_320_She Move It Like - Badshah.mp3"
    },
    {
        name: "Slowly Slowly",
        src: "music/new_320_Slowly Slowly - Guru Randhawa.mp3"
    },
    {
        name: "One Name - Jailer 2",
        src: "music/One Name Jailer 2 128 Kbps.mp3"
    },
    {
        name: "Photo",
        src: "music/Photo Luka Chuppi 128 Kbps.mp3"
    },
    {
        name: "Piya Aaye Na",
        src: "music/Piya Aaye Na - Aashiqui 2 320 Kbps.mp3"
    },
    {
        name: "Proper Patola - Diljit Dosanjh",
        src: "music/Proper Patola Diljit Dosanjh 128 Kbps.mp3"
    },
    {
        name: "Proper Patola - Namaste England",
        src: "music/Proper Patola Namaste England 128 Kbps.mp3"
    },
    {
        name: "Standing in the Ocean",
        src: "music/Standing in the ocean.mp3"
    },
    {
        name: "Kalyani",
        src: "music/Kalyani.mp3"
    },
    {
        name: "Sadi Gali",
        src: "music/Sadi Gali Tanu Weds Manu 128 Kbps.mp3"
    },
    {
        name: "Sauda Khara Khara",
        src: "music/Sauda Khara Khara Good Newwz Akshay Kumar , Kareena , Diljit , Kiara Sukhbir,Dhvani,Lijo,DjChetas.mp3"
    },
    {
        name: "Bilionera",
        src: "music/SpotiDown.App - Bilionera - Otilia.mp3"
    },
    {
        name: "Supreme",
        src: "music/Supreme (PenduJatt.Com.Se) (1).mp3"
    },
    {
        name: "Tere Nainon Mein",
        src: "music/Tere Nainon Mein 9.mp3"
    },
    {
        name: "God Father Title Track",
        src: "music/Title Track God Father Hindi 128 Kbps.mp3"
    },
    {
        name: "Toh Dishoom",
        src: "music/Toh Dishoom (From Dishoom).mp3"
    },
    {
        name: "Ude Dil Befikre",
        src: "music/Ude Dil Befikre Benny Dayal 128 Kbps.mp3"
    },
    {
        name: "Yaad Piya Ki Aane Lagi",
        src: "music/Yaad Piya Ki Aane Lagi - Neha Kakkar, Tanishk Bagchi 320 Kbps.mp3"
    }
];

let currentTrack = 0;

// Restore saved volume and mute preferences.
const savedVolume = localStorage.getItem("sudokuMusicVolume");
const savedMuted = localStorage.getItem("sudokuMusicMuted");

musicPlayer.volume = savedVolume !== null
    ? Math.max(0, Math.min(1, Number(savedVolume)))
    : 0.5;

musicPlayer.muted = savedMuted === "true";

volumeSlider.value = Math.round(musicPlayer.volume * 100);
volumeValue.textContent = volumeSlider.value + "%";

// Load a music track.
function loadTrack(index) {
    currentTrack =
        (index + musicTracks.length) % musicTracks.length;

    musicPlayer.src = musicTracks[currentTrack].src;

    trackName.textContent = musicTracks[currentTrack].name;

    musicPlayer.load();

    musicStatus.textContent =
        "Ready to play. Click Play!";
}

// Play or pause.
async function toggleMusic() {

    if (!musicPlayer.paused) {

        musicPlayer.pause();

        musicStatus.textContent = "Music paused.";

        return;
    }

    try {

        musicStatus.textContent = "Loading music...";

        await musicPlayer.play();

        // Display the correct song name.
        if (isCustomMusicMode) {

            const song = customMusicTracks[customCurrentIndex];

            musicStatus.textContent = song
                ? "🎶 Now playing: " + song.name
                : "🎧 Personal music selected.";

        } else {

            musicStatus.textContent =
                "🎵 Now playing: " + musicTracks[currentTrack].name;

        }

    } catch (error) {

        console.error("Music error:", error.name, error.message);

        musicStatus.textContent =
            "Error: " + error.name + ". Press F12 and check Console.";

    }

}

// Change tracks.
async function changeTrack(index) {
    const wasPlaying = !musicPlayer.paused;

    loadTrack(index);

    if (wasPlaying) {
        try {
            await musicPlayer.play();
        } catch (error) {
            console.error("Unable to play track:", error);
        }
    }
}

function nextTrack() {
    changeTrack(currentTrack + 1);
}

function previousTrack() {
    changeTrack(currentTrack - 1);
}

// Mute and unmute.
function toggleMute() {
    musicPlayer.muted = !musicPlayer.muted;

    localStorage.setItem(
        "sudokuMusicMuted",
        String(musicPlayer.muted)
    );

    updateMuteButton();
}

function updateMuteButton() {
    muteBtn.textContent = musicPlayer.muted
        ? "🔊 Unmute"
        : "🔇 Mute";
}

// Volume control.
volumeSlider.addEventListener("input", function () {
    musicPlayer.volume = Number(this.value) / 100;

    volumeValue.textContent = this.value + "%";

    localStorage.setItem(
        "sudokuMusicVolume",
        String(musicPlayer.volume)
    );
});

// Update Play/Pause button.
musicPlayer.addEventListener("play", function () {
    playPauseBtn.textContent = "⏸️ Pause";
});

musicPlayer.addEventListener("pause", function () {
    playPauseBtn.textContent = "▶️ Play";
});

// Automatically move to the next track when one finishes.
// Handle playlist looping when a song finishes.
musicPlayer.addEventListener("ended", function () {

    // Repeat the current song.
    if (loopMode === "one") {
        musicPlayer.currentTime = 0;

        musicPlayer.play().catch(error => {
            console.error("Loop One playback failed:", error);
        });

        return;
    }

    // Personal playlist.
    if (isCustomMusicMode) {

        const lastIndex = customMusicTracks.length - 1;

        if (customMusicTracks.length === 0) return;

        if (loopMode === "all") {
            const nextIndex = (customCurrentIndex + 1) % customMusicTracks.length;
            playCustomTrack(nextIndex);
        } else if (customCurrentIndex < lastIndex) {
            playCustomTrack(customCurrentIndex + 1);
        }

        return;
    }

    // Default playlist.
    const lastIndex = musicTracks.length - 1;

    if (loopMode === "all") {
        const nextIndex = (currentTrack + 1) % musicTracks.length;
        loadTrack(nextIndex);

        musicPlayer.play().catch(error => {
            console.error("Loop All playback failed:", error);
        });

    } else if (currentTrack < lastIndex) {
        loadTrack(currentTrack + 1);

        musicPlayer.play().catch(error => {
            console.error("Next track playback failed:", error);
        });
    }
});

musicPlayer.addEventListener("error", function () {
    musicStatus.textContent =
        "Music file not found or unsupported. Check the filename.";

    console.error("Failed to load:", musicPlayer.currentSrc);
});

// Initialize the player.
loadTrack(0);
updateMuteButton();
updateLoopButton();