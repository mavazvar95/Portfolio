(() => {
  const section = document.querySelector('#traffic-twin');
  const figure = section.querySelector('.traffic-flow-map');
  const canvas = figure.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const caption = section.querySelector('.traffic-flow-caption');
  const steps = [...section.querySelectorAll('.traffic-flow-steps button')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const mainRoute = new Path2D('M0 235 C130 235 146 160 246 155 S392 188 475 144 S579 93 640 93');
  const alternative = new Path2D('M97 220 C144 144 202 63 286 73 S374 122 475 144');
  const crossing = new Path2D('M246 155 C222 208 246 254 276 300 M475 144 C496 198 548 244 640 247');
  const localRoads = new Path2D(
    'M36 17 Q59 109 122 179 M0 91 L55 77 L159 103 M187 0 Q205 43 249 77 M94 300 Q111 251 154 216 ' +
    'M345 0 Q332 54 364 98 M389 300 Q418 248 421 169 M470 0 Q480 53 435 127 ' +
    'M525 0 L544 76 L617 149 L640 157 M591 180 L568 235 L592 300 M491 217 L467 262 L497 300'
  );
  const sensors = [[97, 220], [246, 155], [475, 144]];
  let frame = 0;
  let active = 0;
  let weights = [1, 0, 0];

  function line(path, color, width, dash = []) {
    context.setLineDash(dash);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke(path);
    context.setLineDash([]);
  }

  function point(x, y, radius, color) {
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    context.fillStyle = color;
    context.fill();
  }

  function draw() {
    context.setTransform(canvas.width / 640, 0, 0, canvas.height / 300, 0, 0);
    context.clearRect(0, 0, 640, 300);
    context.lineCap = 'round';
    line(localRoads, '#333b40', 2);
    line(crossing, '#555c61', 3);
    line(alternative, '#555c61', 3);
    line(mainRoute, '#717779', 4);

    context.globalAlpha = weights[0];
    for (const [x, y] of sensors) {
      point(x, y, 13, '#ff602633');
      point(x, y, 5, '#ff9a76');
    }

    context.globalAlpha = weights[1];
    line(mainRoute, '#ff9a76', 5);
    line(alternative, '#ffba9d', 4, [6, 8]);

    context.globalAlpha = weights[2];
    line(mainRoute, '#ff6026', 5);
    point(475, 144, 14, '#171a1c');
    point(475, 144, 8, '#ff9a76');
    context.globalAlpha = 1;
  }

  function select(index, animated) {
    active = index;
    steps.forEach((button, step) => button.setAttribute('aria-pressed', step === index));
    caption.textContent = steps[index].dataset.caption;
    cancelAnimationFrame(frame);
    const target = steps.map((_, step) => Number(step === index));

    if (!animated || reducedMotion.matches) {
      weights = target;
      draw();
      return;
    }

    const initial = weights;
    const start = performance.now();
    function animate(now) {
      const elapsed = Math.min(1, (now - start) / 420);
      const progress = elapsed * elapsed * (3 - 2 * elapsed);
      weights = initial.map((value, step) => value + (target[step] - value) * progress);
      draw();
      if (elapsed < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  figure.hidden = caption.hidden = false;
  steps.forEach((button, index) => {
    button.disabled = false;
    button.addEventListener('click', () => {
      if (index !== active) select(index, true);
    });
  });
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    draw();
  }).observe(canvas);
  reducedMotion.addEventListener('change', () => select(active, false));
  select(0, false);
})();
