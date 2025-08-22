const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let score = 0;
let dx = gridSize;
let dy = 0;
let changingDirection = false;
let gameInterval;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize,
        y: Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize
    };
}

function drawSnake() {
    snake.forEach(segment => {
        ctx.fillStyle = 'lime';
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
    });
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
}

function updateGame() {
    if (gameOver()) {
        alert('Game Over! Skor Anda: ' + score);
        clearInterval(gameInterval);
        return;
    }

    changingDirection = false;
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = 'Skor: ' + score;
        generateFood();
    } else {
        snake.pop();
    }
}

function gameOver() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }
    const hitWall = snake[0].x < 0 || snake[0].x >= canvas.width || snake[0].y < 0 || snake[0].y >= canvas.height;
    return hitWall;
}

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;
    const key = event.keyCode;
    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingRight = dx === gridSize;
    const goingLeft = dx === -gridSize;

    if (key === 37 && !goingRight) { // Left
        dx = -gridSize;
        dy = 0;
    }
    if (key === 38 && !goingDown) { // Up
        dx = 0;
        dy = -gridSize;
    }
    if (key === 39 && !goingLeft) { // Right
        dx = gridSize;
        dy = 0;
    }
    if (key === 40 && !goingUp) { // Down
        dx = 0;
        dy = gridSize;
    }
}

function main() {
    gameInterval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawFood();
        updateGame();
        drawSnake();
    }, 100);
}

document.addEventListener('keydown', changeDirection);

generateFood();
main();