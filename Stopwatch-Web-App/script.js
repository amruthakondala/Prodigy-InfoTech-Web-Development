
let elapsedTime = 0;
let startTime = 0;
let intervalId = null;

let lapCount = 0;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");


// Format stopwatch time

function formatTime(time) {

    let hours = Math.floor(time / 3600000);

    let minutes = Math.floor((time % 3600000) / 60000);

    let seconds = Math.floor((time % 60000) / 1000);

    let milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0")
    );

}


// Update timer display

function updateDisplay() {

    display.textContent = formatTime(elapsedTime);

}


// Start button

startBtn.addEventListener("click", function () {

    if (intervalId !== null) {
        return;
    }

    startTime = Date.now() - elapsedTime;

    intervalId = setInterval(function () {

        elapsedTime = Date.now() - startTime;

        updateDisplay();

    }, 10);

    pauseBtn.textContent = "Pause";

});


// Pause / Resume button

pauseBtn.addEventListener("click", function () {

    if (intervalId !== null) {

        clearInterval(intervalId);

        intervalId = null;

        pauseBtn.textContent = "Resume";

    } else {

        startTime = Date.now() - elapsedTime;

        intervalId = setInterval(function () {

            elapsedTime = Date.now() - startTime;

            updateDisplay();

        }, 10);

        pauseBtn.textContent = "Pause";

    }

});


// Lap button

lapBtn.addEventListener("click", function () {

    if (intervalId === null || elapsedTime === 0) {
        return;
    }

    lapCount++;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${formatTime(elapsedTime)}</span>
    `;

    lapList.appendChild(li);

});


// Reset button

resetBtn.addEventListener("click", function () {

    clearInterval(intervalId);

    intervalId = null;

    elapsedTime = 0;

    lapCount = 0;

    updateDisplay();

    lapList.innerHTML = "";

    pauseBtn.textContent = "Pause";

});
