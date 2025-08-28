import React, { useRef, useEffect, useState } from 'react';
import Ball from '../logic/Ball';
import Paddle from '../logic/Paddle';

const GameCanvas = ({ setPlayer1Score, setPlayer2Score }) => {
  const canvasRef = useRef(null);
  const [paddle1, setPaddle1] = useState(new Paddle(10, 250, 10, 100, 0.15));
  const [paddle2, setPaddle2] = useState(new Paddle(780, 250, 10, 100, 0.15));
  const [ball, setBall] = useState(new Ball(400, 300, 15, 0.03, 0.03));
  const keysPressed = useRef(new Set()).current;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const gameLoop = () => {
      const newBall = new Ball(ball.x, ball.y, ball.radius, ball.dx, ball.dy);
      newBall.speedMultiplier = ball.speedMultiplier;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Movimiento de las paletas
      const newPaddle1 = new Paddle(paddle1.x, paddle1.y, paddle1.width, paddle1.height, paddle1.speed);
      if (keysPressed.has('w') && newPaddle1.y > 0) {
        newPaddle1.moveUp();
      }
      if (keysPressed.has('s') && newPaddle1.y < canvas.height - newPaddle1.height) {
        newPaddle1.moveDown();
      }
      setPaddle1(newPaddle1);

      const newPaddle2 = new Paddle(paddle2.x, paddle2.y, paddle2.width, paddle2.height, paddle2.speed);
      if (keysPressed.has('ArrowUp') && newPaddle2.y > 0) {
        newPaddle2.moveUp();
      }
      if (keysPressed.has('ArrowDown') && newPaddle2.y < canvas.height - newPaddle2.height) {
        newPaddle2.moveDown();
      }
      setPaddle2(newPaddle2);

      newBall.move();

      // Colisiones con paredes
      if (newBall.y + newBall.radius > canvas.height || newBall.y - newBall.radius < 0) {
        newBall.dy = -newBall.dy;
      }

      // Colisiones con paletas
      if (newBall.checkCollision(paddle1) || newBall.checkCollision(paddle2)) {
        newBall.dx = -newBall.dx;
        newBall.increaseSpeed();
      }

      // Puntuación
      if (newBall.x + newBall.radius > canvas.width) {
        setPlayer1Score(prev => prev + 1);
        newBall.reset();
      } else if (newBall.x - newBall.radius < 0) {
        setPlayer2Score(prev => prev + 1);
        newBall.reset();
      }

      setBall(newBall);

      paddle1.draw(ctx);
      paddle2.draw(ctx);
      newBall.draw(ctx);

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [ball, paddle1, paddle2, setPlayer1Score, setPlayer2Score, keysPressed]);

  useEffect(() => {
    const handleKeyDown = (e) => keysPressed.add(e.key);
    const handleKeyUp = (e) => keysPressed.delete(e.key);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [keysPressed]);

  

  return (
    <div className="game-container">
      <canvas ref={canvasRef} width="800" height="600" />
    </div>
  );
};

export default GameCanvas;
