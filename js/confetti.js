// Victory modal and confetti animation
function closeVictory() {

    document.getElementById("victoryModal")
        .classList.remove("show");

    stopConfetti();
}


// ========================================
// SUDOKU PRO - CONFETTI ANIMATION
// ========================================

const confettiCanvas = document.getElementById("confettiCanvas");
const confettiContext = confettiCanvas.getContext("2d");

let confettiParticles = [];
let confettiAnimationId = null;
let confettiEndTime = 0;


// Theme-based confetti colours
const confettiThemes = {

    purple: [
        "#a855f7",
        "#c084fc",
        "#e9d5ff",
        "#7c3aed",
        "#f0abfc",
        "#ffffff"
    ],

    dark: [
        "#60a5fa",
        "#818cf8",
        "#c084fc",
        "#38bdf8",
        "#e879f9",
        "#ffffff"
    ],

    light: [
        "#f59e0b",
        "#ec4899",
        "#8b5cf6",
        "#06b6d4",
        "#22c55e",
        "#ffffff"
    ],

    ocean: [
        "#06b6d4",
        "#0ea5e9",
        "#38bdf8",
        "#2563eb",
        "#99f6e4",
        "#ffffff"
    ]

};


function getConfettiColors() {

    const selectedTheme =
        localStorage.getItem("sudokuProTheme") || "purple";

    return confettiThemes[selectedTheme] ||
        confettiThemes.purple;
}


function resizeConfettiCanvas() {

    const dpr = window.devicePixelRatio || 1;

    confettiCanvas.width =
        Math.round(window.innerWidth * dpr);

    confettiCanvas.height =
        Math.round(window.innerHeight * dpr);

    confettiCanvas.style.width =
        window.innerWidth + "px";

    confettiCanvas.style.height =
        window.innerHeight + "px";

    confettiContext.setTransform(dpr, 0, 0, dpr, 0, 0);
}


window.addEventListener("resize", resizeConfettiCanvas);

resizeConfettiCanvas();


function launchConfetti() {

    stopConfetti();

    const colors = getConfettiColors();

    confettiParticles = [];

    for (let i = 0; i < 220; i++) {

        confettiParticles.push({

            x: Math.random() * window.innerWidth,

            y: -Math.random() * window.innerHeight,

            size: Math.random() * 7 + 4,

            speedX: (Math.random() - 0.5) * 5,

            speedY: Math.random() * 4 + 2,

            rotation: Math.random() * Math.PI * 2,

            rotationSpeed: (Math.random() - 0.5) * 0.2,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });
    }

    confettiEndTime = performance.now() + 7000;

    confettiAnimationId =
        requestAnimationFrame(animateConfetti);
}


function animateConfetti(now) {

    confettiContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (const particle of confettiParticles) {

        particle.x += particle.speedX;

        particle.y += particle.speedY;

        particle.rotation += particle.rotationSpeed;

        particle.speedY += 0.035;

        confettiContext.save();

        confettiContext.translate(
            particle.x,
            particle.y
        );

        confettiContext.rotate(particle.rotation);

        confettiContext.fillStyle = particle.color;

        confettiContext.fillRect(
            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size * 0.65
        );

        confettiContext.restore();
    }

    if (now < confettiEndTime) {

        confettiAnimationId =
            requestAnimationFrame(animateConfetti);

    } else {

        stopConfetti();
    }
}


function stopConfetti() {

    if (confettiAnimationId !== null) {

        cancelAnimationFrame(confettiAnimationId);

        confettiAnimationId = null;
    }

    confettiParticles = [];

    confettiContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );
}