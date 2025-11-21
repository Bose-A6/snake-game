// Game constants
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game settings
const gridSize = 20; // Size of each block
const canvasSize = 400; // Canvas size (width and height)
canvas.width = canvasSize;
canvas.height = canvasSize;

let snake = [{ x: 100, y: 100 }];
let snakeDirection = "RIGHT";
let food = spawnFood();
let score = 0;
let gameOver = false;

// Game loop
function gameLoop() {
  if (gameOver) {
    alert("Game Over! Final Score: " + score);
    resetGame();
    return;
  }

  setTimeout(() => {
    clearCanvas();
    drawSnake();
    moveSnake();
    checkCollisions();
    checkFoodCollision();
    drawFood();
    gameLoop();
  }, 100);
}

// Draw the canvas
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Draw the snake
function drawSnake() {
  ctx.fillStyle = "green";
  snake.forEach((segment) => {
    ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
  });
}

// Move the snake based on direction
function moveSnake() {
  let head = { ...snake[0] };

  switch (snakeDirection) {
    case "UP":
      head.y -= gridSize;
      break;
    case "DOWN":
      head.y += gridSize;
      break;
    case "LEFT":
      head.x -= gridSize;
      break;
    case "RIGHT":
      head.x += gridSize;
      break;
  }

  snake.unshift(head);
  snake.pop();
}

// Handle arrow key press to change direction
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && snakeDirection !== "DOWN") {
    snakeDirection = "UP";
  } else if (event.key === "ArrowDown" && snakeDirection !== "UP") {
    snakeDirection = "DOWN";
  } else if (event.key === "ArrowLeft" && snakeDirection !== "RIGHT") {
    snakeDirection = "LEFT";
  } else if (event.key === "ArrowRight" && snakeDirection !== "LEFT") {
    snakeDirection = "RIGHT";
  }
});

// Check if the snake eats the food
function checkFoodCollision() {
  if (snake[0].x === food.x && snake[0].y === food.y) {
    score += 10;
    document.getElementById("score").textContent = `Score: ${score}`;
    snake.push({}); // Add a new segment to the snake
    food = spawnFood(); // Spawn a new food
  }
}

// Spawn food at a random position
function spawnFood() {
  let x = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
  let y = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;

  return { x, y };
}

// Draw the food
function drawFood() {
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, gridSize, gridSize);
}

// Check if the snake hits walls or itself
function checkCollisions() {
  const head = snake[0];

  // Check for wall collisions
  if (
    head.x < 0 ||
    head.x >= canvasSize ||
    head.y < 0 ||
    head.y >= canvasSize
  ) {
    gameOver = true;
  }

  // Check for self-collision
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      gameOver = true;
    }
  }
}

// Reset the game
function resetGame() {
  snake = [{ x: 100, y: 100 }];
  snakeDirection = "RIGHT";
  food = spawnFood();
  score = 0;
  document.getElementById("score").textContent = `Score: ${score}`;
  gameOver = false;
  gameLoop();
}

// Start the game
gameLoop();
