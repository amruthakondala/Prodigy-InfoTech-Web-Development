
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");

const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const computerBtn = document.getElementById("computerBtn");

const scoreXDisplay = document.getElementById("scoreX");
const scoreODisplay = document.getElementById("scoreO");
const drawScoreDisplay = document.getElementById("drawScore");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = true;

let computerMode = false;

let scoreX = 0;
let scoreO = 0;
let draws = 0;

const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Handle cell clicks

cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        makeMove(index);

        if (computerMode && gameActive && currentPlayer === "O") {

            setTimeout(computerMove, 400);

        }

    });

});


// Make a move

function makeMove(index) {

    board[index] = currentPlayer;

    cells[index].textContent = currentPlayer;

    cells[index].disabled = true;

    checkWinner();

    if (!gameActive) {
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateStatus();

}


// Check winner

function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            statusText.textContent = "Player " + currentPlayer + " Wins!";

            gameActive = false;

            if (currentPlayer === "X") {

                scoreX++;

                scoreXDisplay.textContent = scoreX;

            } else {

                scoreO++;

                scoreODisplay.textContent = scoreO;

            }

            return;

        }

    }

    // Check draw

    if (!board.includes("")) {

        statusText.textContent = "It's a Draw!";

        gameActive = false;

        draws++;

        drawScoreDisplay.textContent = draws;

    }

}


// Computer move

function computerMove() {

    if (!gameActive) {
        return;
    }

    let availableMoves = [];

    board.forEach(function(value, index) {

        if (value === "") {

            availableMoves.push(index);

        }

    });

    if (availableMoves.length === 0) {
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * availableMoves.length
    );

    const computerChoice = availableMoves[randomIndex];

    makeMove(computerChoice);

}


// Update status

function updateStatus() {

    if (computerMode && currentPlayer === "O") {

        statusText.textContent = "Computer's Turn";

    } else {

        statusText.textContent = "Player " + currentPlayer + "'s Turn";

    }

}


// Restart game

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(function(cell) {

        cell.textContent = "";

        cell.disabled = false;

    });

    updateStatus();

}


// Two player mode

twoPlayerBtn.addEventListener("click", function() {

    computerMode = false;

    twoPlayerBtn.classList.add("active");

    computerBtn.classList.remove("active");

    restartGame();

});


// Computer mode

computerBtn.addEventListener("click", function() {

    computerMode = true;

    computerBtn.classList.add("active");

    twoPlayerBtn.classList.remove("active");

    restartGame();

});


// Restart button

restartBtn.addEventListener("click", restartGame);


// Reset scores

resetScoreBtn.addEventListener("click", function() {

    scoreX = 0;

    scoreO = 0;

    draws = 0;

    scoreXDisplay.textContent = 0;

    scoreODisplay.textContent = 0;

    drawScoreDisplay.textContent = 0;

    restartGame();

});
