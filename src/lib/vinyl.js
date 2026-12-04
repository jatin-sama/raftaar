/** Draws one frame of the rotating vinyl used behind the hero. `size` is CSS pixels. */
export function drawVinyl(ctx, size, t) {
  const c = size / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(c, c);
  ctx.fillStyle = '#0d0d10';
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.98, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(t * 0.00012);
  for (let r = c * 0.3; r < c * 0.96; r += 3) {
    ctx.strokeStyle = `rgba(243,238,226,${0.03 + 0.05 * Math.abs(Math.sin(r * 0.7))})`;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const g = ctx.createLinearGradient(-c, -c, c, c);
  g.addColorStop(0.35, 'rgba(255,214,10,0)');
  g.addColorStop(0.5, 'rgba(255,214,10,.16)');
  g.addColorStop(0.65, 'rgba(255,214,10,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E11D48';
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFD60A';
  ctx.font = `400 ${c * 0.07}px Anton, Impact, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('RAFTAAR', 0, c * 0.02);
  ctx.fillStyle = '#0A0A0B';
  ctx.font = `500 ${c * 0.03}px monospace`;
  ctx.fillText('DELHI · KERALA', 0, c * 0.09);
  ctx.beginPath();
  ctx.arc(0, 0, c * 0.015, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
