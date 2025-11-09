const board = document.getElementById("board");
const ctx = board.getContext("2d");
const square = 20;

// Initial snake
const snake = [
    {x:100, y:100},
    {x:80,  y:100},
    {x:60,  y:100}
];

// Food coordinates
let foodX = -1;
let foodY = -1;

// Snake movement direction
let move = {x: square, y: 0};

// Draw a single square
function draw_rect(part) {
    ctx.fillStyle = "lightblue";
    ctx.strokeStyle = "darkblue";
    ctx.fillRect(part.x, part.y, square, square);
    ctx.strokeRect(part.x, part.y, square, square);
}

// Draw the snake
function drawsnake() {
    snake.forEach(draw_rect);
}

// Generate random food position
function random_food(min, max) {
    return Math.floor(Math.random() * ((max - min) / square)) * square;
}

// Generate food at a free position
function genfood() {
    let valid = false;
    while(!valid) {
        foodX = random_food(0, board.width - square);
        foodY = random_food(0, board.height - square);
        valid = !snake.some(part => part.x === foodX && part.y === foodY);
    }
}

// Draw food
function drawfood() {
    ctx.fillStyle = "red";
    ctx.strokeStyle = "darkred";
    ctx.fillRect(foodX, foodY, square, square);
    ctx.strokeRect(foodX, foodY, square, square);
}

// Clear canvas
function clearcanvas() {
    ctx.fillStyle = "white";
    ctx.strokeStyle = "black"; 
    ctx.fillRect(0, 0, board.width, board.height);
    ctx.strokeRect(0, 0, board.width, board.height);
}
 let score=0;
// Move the snake
function movesnake() {
    const head = {x: snake[0].x + move.x, y: snake[0].y + move.y};
    snake.unshift(head);

const add=document.querySelector(".score")

    // Check if food is eaten
    if (head.x === foodX && head.y === foodY) {
        score++;
        add.innerText= score;
        genfood(); // generate new food
    } else {
        snake.pop(); // remove tail only if food not eaten
    }
}

function checkcollision(){
    const head=snake[0];
    if(head.x<0||head.x>=board.width||head.y<0||head.y>=board.height){
        gameOver=true;
    }
    for(let i=1;i<snake.length;i++){
        if(snake[i].x==head.x&&snake[i].y==head.y){
            gameOver=true;
        }
    }
}


 // Show Game Over Text
    function showGameOver() {
      if (!ctx) return;
      ctx.fillStyle = "black";
      ctx.font = "40px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Game Over", board.width / 2, board.height / 2);
    }


document.addEventListener("keydown",(e)=>{
const curr=move;
if(e.key==="ArrowUp"&&curr.y===0)move={x:0,y:-square}
if(e.key==="ArrowDown"&&curr.y===0) move={x:0,y:square}
if(e.key==="ArrowLeft"&&curr.x===0) move={x:-square,y:0}
if(e.key==="ArrowRight"&&curr.x===0) move={x:square,y:0}
})
let gameOver =false;
// Main game loop
function main() {
    setTimeout(() => {
        clearcanvas();
        if (foodX === -1 && foodY === -1) genfood(); // generate food at start
        checkcollision()
        if(gameOver) {showGameOver();
            return
        }
        movesnake();
        drawsnake();
        drawfood();
        main();
    }, 100);
}

// Start game
main();
