class Ball {
  constructor(x, y, radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
    this.speedMultiplier = 1;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#00FFFF'; // Neon Blue
    ctx.fill();
    ctx.closePath();
  }

  move() {
    this.x += this.dx * this.speedMultiplier;
    this.y += this.dy * this.speedMultiplier;
  }

  increaseSpeed() {
    this.speedMultiplier *= 1.00001;
  }

  checkCollision(paddle) {
    // Lógica de colisión simple
    return (
      this.x > paddle.x &&
      this.x < paddle.x + paddle.width &&
      this.y > paddle.y &&
      this.y < paddle.y + paddle.height
    );
  }

  reset() {
    this.x = 400;
    this.y = 300;
    this.dx = -this.dx;
    this.speedMultiplier = 1;
  }
}

export default Ball;
