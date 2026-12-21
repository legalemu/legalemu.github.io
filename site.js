/* legalemu.me: small extras. Every page works without this file. */
{
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* photo flip */
const coin = document.querySelector('.coin');
if (coin) coin.addEventListener('click', () => coin.classList.toggle('on'));

/* light that follows the mouse on project cards */
for (const card of document.querySelectorAll('.card')) {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', e.clientX - r.left + 'px');
    card.style.setProperty('--y', e.clientY - r.top + 'px');
  });
}

/* network background on the home page */
const canvas = document.getElementById('net');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const H = 820, mouse = { x: -999, y: -999 };
  let W = 0, dots = [];
  const line = (a, b, alpha) => {
    ctx.strokeStyle = `rgba(150,196,255,${alpha})`;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  };
  const setup = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = document.documentElement.clientWidth;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.round(Math.min(110, W / 12)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      dx: (Math.random() - .5) * .35, dy: (Math.random() - .5) * .35
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    dots.forEach((p, i) => {
      if (!calm) { p.x += p.dx; p.y += p.dy; }
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
      for (let j = i + 1; j < dots.length; j++) {
        const d = Math.hypot(p.x - dots[j].x, p.y - dots[j].y);
        if (d < 150) line(p, dots[j], (1 - d / 150) * .38);
      }
      const m = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (m < 190) line(p, mouse, (1 - m / 190) * .6);
      ctx.fillStyle = 'rgba(170,212,255,.7)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, 7); ctx.fill();
    });
    if (!calm) requestAnimationFrame(draw);
  };
  setup(); draw();
  addEventListener('resize', () => {
    if (document.documentElement.clientWidth === W) return;
    setup(); if (calm) draw();
  });
  addEventListener('pointermove', e => { mouse.x = e.pageX; mouse.y = e.pageY; });
}
}
