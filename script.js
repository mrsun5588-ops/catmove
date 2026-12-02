const player = document.getElementById('player');
const SIZE = 64;
let x = window.innerWidth / 2;
let y = window.innerHeight / 2;
let tx = x, ty = y;

function clamp(v, max) { return Math.max(SIZE / 2, Math.min(max - SIZE / 2, v)); }

function setTarget(e) {
  tx = clamp(e.clientX, window.innerWidth);
  ty = clamp(e.clientY, window.innerHeight);
}

window.addEventListener('pointerdown', setTarget);
window.addEventListener('pointermove', e => {
  if (e.buttons || e.pointerType === 'touch') setTarget(e);
});
window.addEventListener('resize', () => {
  tx = clamp(tx, window.innerWidth);
  ty = clamp(ty, window.innerHeight);
});

function loop() {
  x += (tx - x) * 0.2;
  y += (ty - y) * 0.2;
  const flip = tx < x - 1 ? -1 : 1;
  player.style.transform = `translate(${x - SIZE / 2}px, ${y - SIZE / 2}px) scaleX(${flip})`;
  requestAnimationFrame(loop);
}
loop();
