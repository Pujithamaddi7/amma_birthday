// Confetti button
const blowBtn = document.getElementById("blowBtn");
const confettiCanvas = document.getElementById("confetti");

if (blowBtn) {
  blowBtn.addEventListener("click", () => {
    startConfetti();
  });
}

// Photo Slideshow
const slides = document.querySelectorAll(".slideshow img");
let current = 0;

function showNextSlide() {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}

if (slides.length > 0) {
  slides[current].classList.add("active");
  setInterval(showNextSlide, 3000); // change photo every 3 seconds
}

// Confetti animation (same as before)
function startConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const pieces = [];
  const numPieces = 150;

  for (let i = 0; i < numPieces; i++) {
    pieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: 10,
      h: 20,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      speed: Math.random() * 3 + 2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    pieces.forEach((p) => {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      p.y += p.speed;
      if (p.y > confettiCanvas.height) p.y = -20;
    });
    requestAnimationFrame(draw);
  }
  draw();
}
