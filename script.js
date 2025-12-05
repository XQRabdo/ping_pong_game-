

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 400;


let playerY = canvas.height / 2 - 40;
let computerY = canvas.height / 2 - 40;
let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballSpeedX = 4;
let ballSpeedY = 3;
let paddleHeight = 80;
let levelSpeed = 2;


let playerScore = 0;
let computerScore = 0;


let timeLeft = 60;  
let gameRunning = true;

const playerScoreSpan = document.getElementById("playerScore");
const computerScoreSpan = document.getElementById("computerScore");
const timeLeftSpan = document.getElementById("timeLeft");
const resultMessage = document.getElementById("resultMessage");


let timer = setInterval(() => {
    if (!gameRunning) return;

    timeLeft--;
    timeLeftSpan.textContent = timeLeft;

    if (timeLeft <= 0) {
        gameRunning = false;
        endGame();
    }
}, 1000);


function setLevel(level) {
    if (level === "easy") levelSpeed = 1.5;
    if (level === "medium") levelSpeed = 2.5;
    if (level === "hard") levelSpeed = 4;
    resetBall();
}

let upPressed = false;
let downPressed = false;

document.addEventListener("keydown", (e) => {
    if (e.key === "w" || e.key === "ArrowUp") upPressed = true;
    if (e.key === "s" || e.key === "ArrowDown") downPressed = true;
});

document.addEventListener("keyup", (e) => {
    if (e.key === "w" || e.key === "ArrowUp") upPressed = false;
    if (e.key === "s" || e.key === "ArrowDown") downPressed = false;
});


function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height / 2;
    ballSpeedX = 4 * (Math.random() > 0.5 ? 1 : -1);
    ballSpeedY = 3 * (Math.random() > 0.5 ? 1 : -1);
}


function endGame() {
    clearInterval(timer);

    if (playerScore > computerScore) {
        resultMessage.textContent = "Player Wins!";
        resultMessage.style.color = "#4caf50";
    } else if (computerScore > playerScore) {
        resultMessage.textContent = "Computer Wins!";
        resultMessage.style.color = "#ff4444";
    } else {
        resultMessage.textContent = "It's a Draw!";
        resultMessage.style.color = "#ffff00";
    }
}


function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    if (upPressed && playerY > 0) playerY -= 5;
    if (downPressed && playerY < canvas.height - paddleHeight) playerY += 5;

 
    if (computerY + paddleHeight / 2 < ballY) computerY += levelSpeed;
    else computerY -= levelSpeed;


    ballX += ballSpeedX;
    ballY += ballSpeedY;

  
    if (ballY <= 0 || ballY >= canvas.height) ballSpeedY *= -1;

 
    if (
        ballX <= 20 &&
        ballY > playerY &&
        ballY < playerY + paddleHeight
    ) {
        ballSpeedX *= -1;
    }


    if (
        ballX >= canvas.width - 20 &&
        ballY > computerY &&
        ballY < computerY + paddleHeight
    ) {
        ballSpeedX *= -1;
    }


    if (ballX < 0) {
        computerScore++;
        computerScoreSpan.textContent = computerScore;
        resetBall();
    }

    if (ballX > canvas.width) {
        playerScore++;
        playerScoreSpan.textContent = playerScore;
        resetBall();
    }

    ctx.fillStyle = "white";
    ctx.fillRect(10, playerY, 10, paddleHeight);
    ctx.fillRect(canvas.width - 20, computerY, 10, paddleHeight);

  
    ctx.beginPath();
    ctx.arc(ballX, ballY, 8, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(gameLoop);
}

gameLoop();
