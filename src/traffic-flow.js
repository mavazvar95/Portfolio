(() => {
  const section = document.querySelector('#traffic-twin');
  const figure = section.querySelector('.traffic-flow-map');
  const canvas = figure.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const caption = section.querySelector('.traffic-flow-caption');
  const steps = [...section.querySelectorAll('.traffic-flow-steps button')];
  const player = section.querySelector('.traffic-flow-player');
  const playButton = player.querySelector('button');
  const progress = player.querySelector('progress');
  const time = player.querySelector('.traffic-flow-time');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const chapterDuration = 4000;
  const duration = chapterDuration * steps.length;
  const mainRoute = sampleRoute([
    [[0, 235], [130, 235], [146, 160], [246, 155]],
    [[246, 155], [346, 150], [392, 188], [475, 144]],
    [[475, 144], [558, 100], [579, 93], [640, 93]],
  ]);
  const alternative = sampleRoute([
    [[97, 220], [144, 144], [202, 63], [286, 73]],
    [[286, 73], [370, 83], [374, 122], [475, 144]],
  ]);
  const crossing = new Path2D('M246 155 C222 208 246 254 276 300 M475 144 C496 198 548 244 640 247');
  const localRoads = new Path2D(
    'M36 17 Q59 109 122 179 M0 91 L55 77 L159 103 M187 0 Q205 43 249 77 M94 300 Q111 251 154 216 ' +
    'M345 0 Q332 54 364 98 M389 300 Q418 248 421 169 M470 0 Q480 53 435 127 ' +
    'M525 0 L544 76 L617 149 L640 157 M591 180 L568 235 L592 300 M491 217 L467 262 L497 300'
  );
  const sensors = [[97, 220], [246, 155], [475, 144]];
  const junction = [475, 144];
  const pointsOfInterest = [sensors[1], [286, 73], junction];
  const views = [[320, 150, 1], [290, 157, 1.21], [302, 128, 1.22], [420, 142, 1.55]];
  let elapsed = 0;
  let previousFrame = 0;
  let frame = 0;
  let currentChapter = -1;
  let visible = false;
  let playing = false;
  let autoplay = !reducedMotion.matches;

  function sampleRoute(curves) {
    return curves.flatMap((curve, index) => {
      const samples = [];
      for (let point = index ? 1 : 0; point <= 40; point++) {
        const t = point / 40;
        const u = 1 - t;
        samples.push(curve[0].map((_, axis) =>
          u ** 3 * curve[0][axis] + 3 * u ** 2 * t * curve[1][axis] +
          3 * u * t ** 2 * curve[2][axis] + t ** 3 * curve[3][axis]
        ));
      }
      return samples;
    });
  }

  function line(path, color, width, dash = []) {
    context.setLineDash(dash);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke(path);
    context.setLineDash([]);
  }

  function trace(route, color, width, fraction = 1, dash = []) {
    const path = new Path2D();
    path.moveTo(...route[0]);
    const end = Math.floor(fraction * (route.length - 1));
    for (let index = 1; index <= end; index++) path.lineTo(...route[index]);
    line(path, color, width, dash);
  }

  function point(x, y, radius, color) {
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    context.fillStyle = color;
    context.fill();
  }

  function drawVehicles(route, seconds, count, speed, color, end = 1) {
    for (let car = 0; car < count; car++) {
      const position = (seconds * speed + car / count) % 1;
      if (position > end) continue;
      const sample = position * (route.length - 1);
      const start = Math.floor(sample);
      const fraction = sample - start;
      const [x, y] = route[start];
      const [nextX, nextY] = route[start + 1];
      point(x + (nextX - x) * fraction, y + (nextY - y) * fraction, 3.2, color);
    }
  }

  function showChapter(index) {
    if (index === currentChapter) return;
    currentChapter = index;
    steps.forEach((button, step) => button.setAttribute('aria-pressed', step === index));
    caption.textContent = steps[index].dataset.caption;
  }

  function draw() {
    const chapter = Math.min(steps.length - 1, Math.floor(elapsed / chapterDuration));
    const local = (elapsed - chapter * chapterDuration) / chapterDuration;
    const ease = local * local * (3 - 2 * local);
    const [x, y, zoom] = views[chapter].map((value, index) =>
      value + (views[chapter + 1][index] - value) * ease
    );

    showChapter(chapter);
    progress.value = elapsed;
    const clock = '0:' + String(Math.floor(elapsed / 1000)).padStart(2, '0') + ' / 0:12';
    if (time.textContent !== clock) time.textContent = clock;

    context.setTransform(canvas.width / 640, 0, 0, canvas.height / 300, 0, 0);
    context.clearRect(0, 0, 640, 300);
    context.save();
    context.translate(320, 150);
    context.scale(zoom, zoom);
    context.translate(-x, -y);
    context.lineCap = 'round';
    line(localRoads, '#333f44', 2);
    line(crossing, '#555c61', 3);
    trace(alternative, '#566368', 3);
    trace(mainRoute, '#717779', 4);

    const seconds = elapsed / 1000;
    if (chapter === 0) {
      sensors.forEach(([sensorX, sensorY], index) => {
        const halo = (local * 2 + index / sensors.length) % 1;
        context.globalAlpha = 1 - halo;
        point(sensorX, sensorY, 8 + 14 * halo, '#ff602655');
        context.globalAlpha = 1;
        point(sensorX, sensorY, 4.5, '#ff9a76');
      });
      drawVehicles(mainRoute, seconds, 9, 0.13, '#ffe2d0');
    } else if (chapter === 1) {
      const revealed = Math.min(1, local * 2.4);
      trace(mainRoute, '#ff9a76', 5);
      trace(alternative, '#ffceab', 4, revealed, [7, 7]);
      drawVehicles(mainRoute, seconds, 8, 0.13, '#ffe2d0');
      drawVehicles(alternative, seconds, 5, 0.15, '#ffceab', revealed);
    } else {
      trace(mainRoute, '#ff6026', 5);
      point(...junction, 12 + 8 * Math.sin(local * Math.PI), '#ff60265c');
      point(...junction, 6, '#ffe2d0');
      drawVehicles(mainRoute, seconds, 8, 0.13, '#fff1e9');
    }
    context.restore();
    drawLabel(pointsOfInterest[chapter], steps[chapter].dataset.mapLabel, x, y, zoom);
  }

  function drawLabel([pointX, pointY], label, x, y, zoom) {
    const targetX = 320 + (pointX - x) * zoom;
    const targetY = 150 + (pointY - y) * zoom;
    context.font = '650 19px Manrope, Arial, sans-serif';
    const width = context.measureText(label).width + 24;
    const left = Math.min(624 - width, Math.max(16, targetX + 19));
    const top = Math.min(228, Math.max(16, targetY - 55));

    const connector = new Path2D();
    connector.moveTo(targetX, targetY);
    connector.lineTo(left, top + 32);
    line(connector, '#ff9a76', 1);
    context.fillStyle = '#171d20';
    context.fillRect(left, top, width, 34);
    context.strokeStyle = '#b06f59';
    context.strokeRect(left, top, width, 34);
    context.fillStyle = '#ffe4d5';
    context.textBaseline = 'middle';
    context.fillText(label, left + 12, top + 17);
  }

  function setPlaying(value) {
    playing = value;
    playButton.toggleAttribute('data-playing', playing);
    playButton.textContent = playing
      ? '[[t:Pause animation]]'
      : elapsed >= duration ? '[[t:Replay animation]]' : '[[t:Play animation]]';
    updateFrameRequest();
  }

  function updateFrameRequest() {
    cancelAnimationFrame(frame);
    frame = previousFrame = 0;
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(advance);
  }

  function advance(now) {
    if (previousFrame) elapsed = Math.min(duration, elapsed + now - previousFrame);
    previousFrame = now;
    draw();
    if (elapsed < duration) frame = requestAnimationFrame(advance);
    else setPlaying(false);
  }

  playButton.addEventListener('click', () => {
    autoplay = false;
    if (elapsed >= duration) elapsed = 0;
    setPlaying(!playing);
    draw();
  });

  steps.forEach((button, index) => {
    button.disabled = false;
    button.addEventListener('click', () => {
      autoplay = false;
      elapsed = index * chapterDuration + chapterDuration * 0.6;
      setPlaying(false);
      draw();
    });
  });

  figure.hidden = caption.hidden = player.hidden = false;
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    draw();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.45;
    if (visible && autoplay) {
      autoplay = false;
      setPlaying(true);
    } else updateFrameRequest();
  }, { threshold: 0.45 }).observe(figure);

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      autoplay = false;
      setPlaying(false);
    }
  });
  document.addEventListener('visibilitychange', updateFrameRequest);
  draw();
})();
