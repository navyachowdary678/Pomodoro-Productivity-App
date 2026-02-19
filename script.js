let timerDisplay = document.getElementById("timer");
let prompt = document.getElementById("prompt");
let modeDisplay = document.getElementById("mode");
let cyclesDisplay = document.getElementById("cycles");

let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let skipBtn = document.getElementById("skipBtn");

// Default values
let focusTime = 25 * 60;
let shortBreak = 5 * 60;
let longBreak = 15 * 60;

let currentTime = focusTime;
let timerInterval = null;
let mode = "focus"; // focus, shortBreak, longBreak
let cycles = 0;

// Progress ring
const circle = document.querySelector(".progress-ring__circle");
const radius = circle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;

circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = 0;

// Update progress ring
function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

function updateDisplay() {
    let minutes = Math.floor(currentTime / 60);
    let seconds = currentTime % 60;
    timerDisplay.innerHTML = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    let total = mode === "focus" ? focusTime : mode === "shortBreak" ? shortBreak : longBreak;
    let percent = (currentTime / total) * 100;
    setProgress(percent);
}

// Real-time prompts
function updatePrompt() {
    if (mode === "focus") {
        if (currentTime === focusTime) prompt.innerText = "Focus started! You got this! 🚀";
        else if (currentTime === 300) prompt.innerText = "5 minutes left — finish strong! 💪";
        else if (currentTime % 60 === 0) prompt.innerText = "Stay focused!";
    } else {
        prompt.innerText = "Take a break! ☕ Relax!";
    }
}

function switchMode(newMode) {
    mode = newMode;
    modeDisplay.innerText = newMode === "focus" ? "Focus" :
                            newMode === "shortBreak" ? "Short Break" : "Long Break";

    if (newMode === "focus") currentTime = focusTime;
    else if (newMode === "shortBreak") currentTime = shortBreak;
    else currentTime = longBreak;

    updateDisplay();
    updatePrompt();
}

// Timer countdown
function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        currentTime--;
        updateDisplay();
        updatePrompt();

        if (currentTime <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            if (mode === "focus") {
                cycles++;
                cyclesDisplay.innerText = cycles;

                if (cycles % 4 === 0) switchMode("longBreak");
                else switchMode("shortBreak");
            } else {
                switchMode("focus");
            }
        }
    }, 1000);
}

// Buttons
startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    prompt.innerText = "Paused.";
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    switchMode("focus");
    prompt.innerText = "Timer reset. Ready when you are!";
});

skipBtn.addEventListener("click", () => {
    if (mode !== "focus") {
        switchMode("focus");
        prompt.innerText = "Break skipped. Back to work! 💼";
    }
});

// Initialize
updateDisplay();
