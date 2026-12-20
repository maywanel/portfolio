export function attachHeroParticles(word: HTMLElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const surface = word.closest('.hero')!;
  if (!context) return () => {};
  let points: { x: number; y: number; homeX: number; homeY: number }[] = [];
  let width = 0;
  let height = 0;
  let radius = 80;
  let dot = 1;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let previousTime = 0;

  function draw() {
    context!.clearRect(0, 0, width, height);
    context!.beginPath();
    for (const point of points) {
      context!.moveTo(point.x + dot, point.y);
      context!.arc(point.x, point.y, dot, 0, Math.PI * 2);
    }
    context!.fill();
  }

  function tick(time: number) {
    const ease = 1 - Math.exp(-Math.min(40, previousTime ? time - previousTime : 16) / 80);
    previousTime = time;
    let unsettled = false;
    for (const point of points) {
      const dx = pointer ? point.homeX - pointer.x : radius;
      const dy = pointer ? point.homeY - pointer.y : radius;
      const distance = Math.hypot(dx, dy);
      const force = pointer && distance < radius ? (1 - distance / radius) * 38 : 0;
      const targetX = point.homeX + (distance ? dx / distance : 1) * force;
      const targetY = point.homeY + (distance ? dy / distance : 0) * force;
      point.x += (targetX - point.x) * ease;
      point.y += (targetY - point.y) * ease;
      if (Math.abs(targetX - point.x) + Math.abs(targetY - point.y) > .1) unsettled = true;
      else { point.x = targetX; point.y = targetY; }
    }
    draw();
    frame = unsettled ? requestAnimationFrame(tick) : 0;
  }

  function schedule() {
    if (!frame) { previousTime = 0; frame = requestAnimationFrame(tick); }
  }

  function resize() {
    cancelAnimationFrame(frame); frame = 0; pointer = null;
    width = word.clientWidth; height = word.clientHeight;
    if (!width || !height) return;
    const style = getComputedStyle(word);
    const sample = document.createElement('canvas');
    sample.width = width; sample.height = height;
    const mask = sample.getContext('2d', { willReadFrequently: true });
    if (!mask) return;
    mask.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    mask.letterSpacing = style.letterSpacing;
    mask.textAlign = 'center';
    const metrics = mask.measureText(word.textContent!);
    const baseline = (height - (metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent)) / 2 + metrics.fontBoundingBoxAscent;
    mask.fillText(word.textContent!, width / 2, baseline);
    const pixels = mask.getImageData(0, 0, width, height).data;
    // Bound sampling work on ultrawide displays instead of scaling particle count with pixels.
    const step = Math.max(4, Math.ceil(Math.sqrt(width * height / 12000)));
    points = [];
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        if (pixels[(y * width + x) * 4 + 3] > 128) points.push({ x, y, homeX: x, homeY: y });
      }
    }
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
    context!.setTransform(scale, 0, 0, scale, 0, 0);
    context!.fillStyle = style.color;
    radius = Math.min(110, Math.max(50, width * .075));
    dot = Math.max(.85, step * .18);
    draw();
    word.dataset.particles = 'ready';
  }

  function move(event: Event) {
    const mouse = event as PointerEvent;
    if (mouse.pointerType !== 'mouse') return;
    const rect = word.getBoundingClientRect();
    pointer = { x: mouse.clientX - rect.left, y: mouse.clientY - rect.top };
    if (pointer.x < -radius || pointer.x > width + radius || pointer.y < -radius || pointer.y > height + radius) pointer = null;
    schedule();
  }
  function reset() { pointer = null; schedule(); }
  const observer = new ResizeObserver(resize);
  observer.observe(word);
  surface.addEventListener('pointermove', move, { passive: true });
  surface.addEventListener('pointerleave', reset);
  surface.addEventListener('pointercancel', reset);
  window.addEventListener('scroll', reset, { passive: true });
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    surface.removeEventListener('pointermove', move);
    surface.removeEventListener('pointerleave', reset);
    surface.removeEventListener('pointercancel', reset);
    window.removeEventListener('scroll', reset);
    delete word.dataset.particles;
    context.clearRect(0, 0, width, height);
  };
}
