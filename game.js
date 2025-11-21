// Game constants
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Set up the canvas size
const gridSize = 20; // Size of each block
const canvasSize = 400; // Canvas width/height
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
    showGameOverOverlay();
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
  }, 150); // Increased delay to reduce speed
}

// Clear the canvas for the next frame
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

// Move the snake in the current direction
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

  snake.unshift(head); // Add new head at the front
  snake.pop(); // Remove the last part of the snake (tail)
}

// Listen for keyboard input to change direction
document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowUp":
      if (snakeDirection !== "DOWN") snakeDirection = "UP";
      break;
    case "ArrowDown":
      if (snakeDirection !== "UP") snakeDirection = "DOWN";
      break;
    case "ArrowLeft":
      if (snakeDirection !== "RIGHT") snakeDirection = "LEFT";
      break;
    case "ArrowRight":
      if (snakeDirection !== "LEFT") snakeDirection = "RIGHT";
      break;
  }
});

// Add event listener for the restart button
document.getElementById("restart-button").addEventListener("click", () => {
  resetGame();
});

// Check for collisions with walls or itself
function checkCollisions() {
  const head = snake[0];

  // Check wall collisions
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    gameOver = true;
  }

  // Check self-collision
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      gameOver = true;
    }
  }
}

// Spawn food at a random location
function spawnFood() {
  return {
    x: Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize,
    y: Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize,
  };
}

// Draw the food with a pulsing effect
function drawFood() {
  const pulse = Math.sin(Date.now() / 200) * 2 + gridSize; // Pulsing size
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(
    food.x + gridSize / 2,
    food.y + gridSize / 2,
    pulse / 2,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

// Check if the snake eats the food
function checkFoodCollision() {
  const head = snake[0];
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById("score").textContent = "Score: " + score;

    // Flash effect for food
    ctx.fillStyle = "yellow";
    ctx.fillRect(food.x, food.y, gridSize, gridSize);

    food = spawnFood();
    snake.push({}); // Grow the snake
  }
}

// Reset the game
function resetGame() {
  snake = [{ x: 100, y: 100 }];
  snakeDirection = "RIGHT";
  food = spawnFood();
  score = 0;
  gameOver = false;
  document.getElementById("score").textContent = "Score: 0";
  gameLoop();
}

// Show the game-over overlay
function showGameOverOverlay() {
  const overlay = document.getElementById("game-over-overlay");
  const finalScore = document.getElementById("final-score");
  finalScore.textContent = `Final Score: ${score}`;
  overlay.classList.add("active");
}

// Hide the game-over overlay
function hideGameOverOverlay() {
  const overlay = document.getElementById("game-over-overlay");
  overlay.classList.remove("active");
}

// Add event listener for the overlay restart button
document
  .getElementById("overlay-restart-button")
  .addEventListener("click", () => {
    hideGameOverOverlay();
    resetGame();
  });

// Start the game
gameLoop();
