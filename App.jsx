
import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {

    const canvasRef = useRef(null);

    const [score, setScore] = useState(0);
    const [gameKey, setGameKey] = useState(0);

    useEffect(() => {

        let canvas = canvasRef.current;
        let ctx = canvas.getContext("2d");

        let box = 20;

        let snake = [{ x: 200, y: 200 }];

        let food = {
            x: 100,
            y: 100
        };

        let direction = "RIGHT";

        function changeDirection(e) {

            if (e.key === "ArrowUp" && direction !== "DOWN")
                direction = "UP";

            else if (e.key === "ArrowDown" && direction !== "UP")
                direction = "DOWN";

            else if (e.key === "ArrowLeft" && direction !== "RIGHT")
                direction = "LEFT";

            else if (e.key === "ArrowRight" && direction !== "LEFT")
                direction = "RIGHT";
        }

        document.addEventListener("keydown", changeDirection);

        function draw() {

            ctx.clearRect(0, 0, 400, 400);

            ctx.fillStyle = "red";
            ctx.fillRect(food.x, food.y, box, box);

            // Draw snake
            for (let i = 0; i < snake.length; i++) {

                ctx.fillStyle = i === 0 ? "lime" : "green";

                ctx.fillRect(
                    snake[i].x,
                    snake[i].y,
                    box,
                    box
                );
            }

            let headX = snake[0].x;
            let headY = snake[0].y;

            if (direction === "UP") headY -= box;
            if (direction === "DOWN") headY += box;
            if (direction === "LEFT") headX -= box;
            if (direction === "RIGHT") headX += box;

            // Wall collision
            if (
                headX < 0 ||
                headY < 0 ||
                headX >= 400 ||
                headY >= 400
            ) {
                clearInterval(game);
                document.removeEventListener("keydown", changeDirection);
                alert("Game Over! Your Score: " + currentScore);
                return;
            }

            let newHead = {
                x: headX,
                y: headY
            };

            if (headX === food.x && headY === food.y) {

                currentScore++;

                setScore(currentScore);

                food = {
                    x: Math.floor(Math.random() * 20) * box,
                    y: Math.floor(Math.random() * 20) * box
                };

            } else {
                snake.pop();
            }

            snake.unshift(newHead);
        }

        let currentScore = 0;

        let game = setInterval(draw, 150);

        return () => {
            clearInterval(game);
            document.removeEventListener("keydown", changeDirection);
        };

    }, [gameKey]);

    function startGame() {
        setScore(0);
        setGameKey(gameKey + 1);
    }

    return (
        <div className="container">
            <h1>🐍 Snake Game</h1>
            <h3>Score: {score}</h3>
            <canvas
                ref={canvasRef}
                width="400"
                height="400"
            ></canvas>
            <br />
            <button onClick={startGame}>
                Restart Game
            </button>

            <p>Use Arrow Keys to Move</p>

        </div>
    );
}

export default App;