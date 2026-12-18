const $ = (q) => document.querySelector(q),
  hero = $(".hero"),
  canvas = $("#scene canvas"),
  ctx = canvas.getContext("2d"),
  motion = $("#motion"),
  menu = $("#menu"),
  nav = $("nav");
const scene = $("#scene");
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
let running = !reduce.matches,
  visible = true,
  w,
  h,
  x = 0,
  y = 0,
  tx = 0,
  ty = 0,
  time = 0,
  last = 0,
  frame,
  seed = 931;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
let layer = document.createElement("canvas"),
  density = 1,
  dpr = 1;
const clock = $("#clock"),
  hour = $(".dial output"),
  curve = [
    0.18, 0.12, 0.08, 0.07, 0.09, 0.19, 0.38, 0.77, 1, 0.82, 0.59, 0.56, 0.61,
    0.65, 0.66, 0.64, 0.74, 0.92, 1, 0.79, 0.6, 0.48, 0.38, 0.26,
  ];
let mode = 0;
function origin(g) {
  const s = Math.min(w / 810, h / 690);
  g.translate(w * 0.5, h * 0.575);
  g.scale(s, s);
}
function road(t, l) {
  const b = 4 - 8 * t,
    a = 2.21 + 0.53 * Math.sin(b * 0.84) + l / 45;
  return [(a - b) * 44, (a + b) * 20 - 22];
}
function paint() {
  layer.width = canvas.width;
  layer.height = canvas.height;
  const g = layer.getContext("2d"),
    t = +clock.value,
    day = Math.max(0, Math.sin(((t - 6) * Math.PI) / 14));
  seed = 87;
  g.scale(dpr, dpr);
  origin(g);
  const ink = "#242627",
    paper = "#f6f5f0",
    orange = "#ff6026",
    wire = mode === 1;
  const pt = (a, b, z = 0) => [(a - b) * 44, (a + b) * 20 - z];
  function path(points, fill, line, width = 1) {
    g.beginPath();
    for (let xy of points) g.lineTo(...xy);
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (line) {
      g.strokeStyle = line;
      g.lineWidth = width;
      g.stroke();
    }
  }
  function dot(x, y, r, c) {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  function stroke(p, c, l = 1) {
    path(p, null, c, l);
  }
  const shade = (n) => "hsl(47 6% " + n * (0.72 + day * 0.28) + "%)";
  const sunX = 60 + (t - 12) * 6,
    sunY = -123 - day * 42;
  dot(sunX, sunY, 181, orange);
  g.save();
  g.clip();
  for (let j = 0; j < 6200; j++)
    dot(
      sunX + rand() * 380 - 190,
      sunY + rand() * 380 - 190,
      rand() * 0.95,
      "#f8f6ec42",
    );
  g.restore();
  g.setLineDash([3, 5]);
  for (let i = -5; i <= 5; i++) {
    stroke([pt(i, -5.7), pt(i, 5.7)], "#5c5b5550", 0.7);
    stroke([pt(-5.7, i), pt(5.7, i)], "#5c5b5550", 0.7);
  }
  g.setLineDash([]);
  for (let [x0, y0] of [
    [-324, -255],
    [324, -255],
    [-324, 211],
    [324, 211],
  ]) {
    stroke(
      [
        [x0 - 6, y0],
        [x0 + 6, y0],
      ],
      "#686965",
    );
    stroke(
      [
        [x0, y0 - 6],
        [x0, y0 + 6],
      ],
      "#686965",
    );
  }
  const top = [pt(-4, -4), pt(4, -4), pt(4, 4), pt(-4, 4)];
  for (let [a, b, col] of [
    [top[3], top[2], "#4c4e4c"],
    [top[2], top[1], "#242624"],
  ]) {
    const side = [a, b, [b[0], b[1] + 40], [a[0], a[1] + 40]];
    path(side, col, ink);
    for (let j = 0; j < 170; j++) {
      let q = rand(),
        u = a[0] + q * (b[0] - a[0]),
        v = a[1] + q * (b[1] - a[1]);
      stroke(
        [
          [u, v],
          [u, v + 39],
        ],
        "#ffffff19",
        rand() * 1.7,
      );
    }
    for (let z of [7, 29, 33])
      stroke(
        [
          [a[0], a[1] + z],
          [b[0], b[1] + z],
        ],
        z === 29 ? orange : "#888a84",
        z === 29 ? 2 : 0.6,
      );
  }
  path(top, wire ? "#272929" : shade(72), ink);
  const water = [pt(-4, -0.54), pt(4, -0.54), pt(4, 0.54), pt(-4, 0.54)];
  path(water, wire ? "#101212" : "#333b3d");
  for (let j = 0; j < 580; j++) {
    let a = rand() * 7.8 - 4,
      b = rand() - 0.5;
    stroke([pt(a, b), pt(a + rand() * 0.15, b)], "#faf8ef67", 0.65);
  }
  function block(a, b, u, v, z, r) {
    let A = pt(a, b, z),
      B = pt(a + u, b, z),
      C = pt(a + u, b + v, z),
      D = pt(a, b + v, z);
    const face = wire ? "#333737" : shade(72 + r * 21);
    path([D, C, pt(a + u, b + v), pt(a, b + v)], face, ink, 0.6);
    path(
      [C, B, pt(a + u, b), pt(a + u, b + v)],
      wire ? "#202323" : shade(24 + r * 29),
      ink,
      0.65,
    );
    path(
      [A, B, C, D],
      wire ? "#4c504e" : shade(97),
      wire ? "#a8a9a3" : ink,
      0.65,
    );
    if (z > 22) {
      for (let side of [-1, 1]) {
        let length = (side < 0 ? u : v) * 44;
        for (let i = 2; i < length - 1; i += 3.8) {
          let band = rand();
          for (let j = 4; j < z - 2; j += 5) {
            let light = rand();
            let colour =
              light > day * 0.29 + 0.71
                ? "#ffdab3"
                : side === 1
                  ? "#151616bb"
                  : "#343737a8";
            if (!wire) g.fillStyle = colour;
            if (!wire && light > 0.12)
              g.fillRect(C[0] + side * i - 1, C[1] - i * 0.455 + j, 2.1, 2.8);
          }
          if (!wire && band > 0.62)
            stroke(
              [
                [C[0] + side * i, C[1] - i * 0.455],
                [C[0] + side * i, C[1] - i * 0.455 + z],
              ],
              "#11111155",
              0.7,
            );
        }
      }
      const [x0, y0] = pt(a + u * 0.48, b + v * 0.49, z);
      path(
        [
          [x0 - 6, y0],
          [x0, y0 - 3],
          [x0 + 6, y0],
          [x0, y0 + 3],
        ],
        "#797b77",
        ink,
        0.7,
      );
      if (z > 105) {
        stroke(
          [
            [x0, y0],
            [x0, y0 - 28],
          ],
          ink,
          1.3,
        );
        dot(x0, y0 - 28, 2.2, orange);
      }
    }
  }
  for (let i = -4; i < 4; i++)
    for (let j = -4; j < 4; j++) {
      if (j === 0 || j === -1) continue;
      path(
        [
          pt(i + 0.07, j + 0.07),
          pt(i + 0.93, j + 0.07),
          pt(i + 0.93, j + 0.93),
          pt(i + 0.07, j + 0.93),
        ],
        wire ? "#555753" : shade(91),
        "#434644",
        0.75,
      );
    }
  for (let i = -3; i <= 3; i++) {
    if (!i) continue;
    stroke([pt(i, -4), pt(i, 4)], wire ? "#b8bbb5" : ink, i === -2 ? 6 : 1.2);
    stroke([pt(-4, i), pt(4, i)], wire ? "#b8bbb5" : ink, 1.2);
  }
  for (let k = -8; k < 8; k++)
    for (let i = -4; i < 4; i++) {
      let j = k - i;
      if (j < -4 || j > 3 || j === -1 || j === 0) continue;
      let dist = Math.exp(-((i + 0.7) ** 2 + (j + 2.35) ** 2) / 3.7);
      let n = rand() > 0.35 ? 2 : 1;
      for (let a = 0; a < n; a++)
        for (let b = 0; b < n; b++) {
          let A = i + 0.1 + (a * 0.82) / n,
            B = j + 0.1 + (b * 0.82) / n;
          let z = 8 + rand() * 32 + dist * (0.24 + rand() ** 1.65) * 165;
          if (i >= 2 || j >= 2) z *= 0.65;
          if (
            Math.abs(
              A + 0.39 / n - 2.21 - 0.53 * Math.sin((B + 0.39 / n) * 0.84),
            ) <
            0.32 + 0.37 / n
          )
            continue;
          block(A, B, 0.75 / n, 0.75 / n, z, rand());
        }
    }
  for (let i = -4; i < 4; i += 0.17) {
    for (let j of [-0.78, 0.78]) {
      let [a, b] = pt(i, j);
      stroke(
        [
          [a, b],
          [a, b - 7],
        ],
        ink,
        1,
      );
      dot(a, b - 8, 3 + rand() * 2, wire ? "#434443" : "#595e57");
    }
  }
  for (let k = 0; k < 16; k++) {
    let [a, b] = road(k / 16, 0);
    stroke(
      [
        [a, b],
        [a, b + 22],
      ],
      "#333534",
      4,
    );
  }
  for (let [width, c] of [
    [22, ink],
    [18, orange],
    [14, "#323332"],
    [1, "#eee9df"],
  ]) {
    let pts = [];
    for (let i = 0; i <= 200; i++) pts.push(road(i / 200, 0));
    stroke(pts, c, width);
  }
  for (let l of [-9, 9]) {
    let [a, b] = road(0.5, l);
    for (let k = -4; k <= 4; k++)
      if (k)
        stroke(
          [[a, b - 85 + Math.abs(k) * 4], road(0.5 + k * 0.047, l)],
          "#f7f5eb",
          1.25,
        );
    stroke(
      [
        [a, b],
        [a, b - 92],
      ],
      ink,
      4,
    );
    stroke(
      [
        [a - 1, b],
        [a - 1, b - 92],
      ],
      paper,
      1.4,
    );
    dot(a, b - 92, 2.4, orange);
  }
  if (mode === 1) {
    for (let j of [-3, -1, 1, 3]) {
      let p = pt(-4, j, 5),
        q = pt(4, j, 5);
      stroke([p, q], orange, 2);
      for (let i = -3; i <= 3; i += 2) {
        let v = pt(i, j, 5);
        dot(...v, 5, paper);
        dot(...v, 2, ink);
      }
    }
  }
  if (mode === 2) {
    for (let i = 0; i < 42; i++) {
      let p = pt(-rand() * 3, rand() * 3 + 1, 12),
        q = pt(rand() * 4, -rand() * 3 - 1, 15);
      g.beginPath();
      g.moveTo(...p);
      g.bezierCurveTo(
        p[0],
        p[1] - 240 * rand(),
        q[0],
        q[1] - 190 * rand(),
        ...q,
      );
      g.strokeStyle = i % 3 ? "#ff6026cc" : "#fffefce0";
      g.lineWidth = 1.45;
      g.stroke();
      dot(...p, 2, orange);
      dot(...q, 2, orange);
    }
  }
}
let worker,
  version = 0,
  ready = false;
function build() {
  const t = +clock.value;
  density = curve[t];
  hour.textContent = String(t).padStart(2, "0") + ":00";
  clock.setAttribute("aria-valuetext", hour.textContent);
  if (!("OffscreenCanvas" in window && "Worker" in window)) {
    paint();
    ready = true;
    return;
  }
  if (!worker) {
    const program =
      [paint, origin, road, rand].map((fn) => fn.toString()).join("\n") +
      `
let canvas,layer,w,h,dpr,clock,seed,mode;
 onmessage=({data})=>{
 ({canvas,w,h,dpr,clock,mode}=data)
 layer=new OffscreenCanvas(canvas.width,canvas.height)
 paint()
 const image=layer.transferToImageBitmap()
 postMessage({image,version:data.version},[image])
 }`;
    const url = URL.createObjectURL(
      new Blob([program], { type: "text/javascript" }),
    );
    worker = new Worker(url);
    URL.revokeObjectURL(url);
    worker.onmessage = ({ data }) => {
      if (data.version !== version) {
        data.image.close();
        return;
      }
      layer.close?.();
      layer = data.image;
      ready = true;
      draw();
    };
    worker.onerror = () => {
      worker.terminate();
      worker = null;
      layer = document.createElement("canvas");
      paint();
      ready = true;
      draw();
    };
  }
  worker.postMessage({
    canvas: { width: canvas.width, height: canvas.height },
    w,
    h,
    dpr,
    mode,
    clock: { value: t },
    version: ++version,
  });
}
function draw() {
  if (!ready) return;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.scale(1.038, 1.038);
  ctx.translate(-w * 0.5 + x * 11, -h * 0.5 + y * 9);
  ctx.drawImage(layer, 0, 0, w, h);
  origin(ctx);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  for (let i = 0; i < 68 * density; i++) {
    let dir = i % 2 ? 1 : -1,
      l = dir * 3.7,
      t =
        (i * 0.618033 +
          dir * time * (0.045 + (i % 7) * 0.0015) * (1.3 - density * 0.6) +
          10) %
        1;
    if (t < 0) t += 1;
    let a = road(t, l),
      b = road(t - dir * 0.012, l);
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.strokeStyle = dir < 0 ? "#ff6026" : "#f4f3ec";
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.globalAlpha = 0.92;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = dir < 0 ? "#ffe9b7" : "#ffffff";
    ctx.fillRect(a[0] - 1.3, a[1] - 1.3, 2.6, 2.6);
  }
  ctx.restore();
}
function resize() {
  if (w === scene.clientWidth && h === scene.clientHeight) return;
  w = scene.clientWidth;
  h = scene.clientHeight;
  dpr = Math.min(devicePixelRatio, 1.4);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  build();
  draw();
}
let pending;
clock.oninput = () => {
  hour.textContent = String(clock.value).padStart(2, "0") + ":00";
  clock.setAttribute("aria-valuetext", hour.textContent);
  clearTimeout(pending);
  pending = setTimeout(() => {
    build();
    draw();
  }, 80);
};
function tick(t) {
  if (t - last < 32) {
    frame = requestAnimationFrame(tick);
    return;
  }
  let dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  time += dt;
  x += (tx - x) * 0.065;
  y += (ty - y) * 0.065;
  draw();
  frame = requestAnimationFrame(tick);
}
function update() {
  cancelAnimationFrame(frame);
  let title = running ? "[[t:Pause traffic]]" : "[[t:Play traffic]]";
  motion.firstElementChild.textContent = title;
  motion.setAttribute("aria-label", title);
  motion.classList.toggle("paused", !running);
  if (running && visible && !document.hidden) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}
motion.onclick = () => {
  running = !running;
  update();
};
reduce.onchange = () => {
  running = !reduce.matches;
  update();
};
scene.onpointermove = scene.onpointerdown = (e) => {
  tx = ((e.clientX - scene.getBoundingClientRect().left) / w) * 2 - 1;
  ty = ((e.clientY - scene.getBoundingClientRect().top) / h) * 2 - 1;
};
scene.onpointerleave = () => {
  tx = ty = 0;
};
new ResizeObserver(resize).observe(scene);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(scene);
document.addEventListener("visibilitychange", update);
resize();
update();

buttons("#views", (_, i) => {
  mode = i;
  build();
  draw();
  $("#caption").textContent = [
    "[[t:Building form & street activity]]",
    "[[t:Street grid & intersections]]",
    "[[t:Illustrative trips across the river]]",
  ][i];
});
