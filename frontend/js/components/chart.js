// Tiny dependency-free bar chart on canvas.
export function barChart(canvas, labels, values, color = '#0e9f8a') {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  const height = 220;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const max = Math.max(1, ...values);
  const pad = 28;
  const barW = (width - pad * 2) / values.length;
  ctx.font = '12px system-ui';
  ctx.textAlign = 'center';
  values.forEach((value, i) => {
    const h = ((height - 60) * value) / max;
    const x = pad + i * barW + barW * 0.18;
    const y = height - 34 - h;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, barW * 0.64, h, 6);
    ctx.fill();
    ctx.fillStyle = getComputedStyle(document.body).color;
    ctx.fillText(String(value), x + barW * 0.32, y - 6);
    ctx.fillText(labels[i], x + barW * 0.32, height - 14);
  });
}
