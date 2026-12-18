(() => {
  const canvas = document.querySelector("#layers"),
    ctx = canvas.getContext("2d");
  const section = document.querySelector("#expertise"),
    figure = canvas.parentElement,
    reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector("#expandStack"),
    choices = all("[data-disciplinary]"),
    panels = all(".skill");
  let current = 0,
    spread = 0,
    turn = 0,
    target = 0,
    raf = 0,
    reveal = 0,
    seed = 1;
  const paper = "#faf8ed",
    orange = "#ff6026",
    tau = 2 * Math.PI;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function line(points, stroke, width = 1, fill = "") {
    ctx.beginPath();
    for (const p of points) ctx.lineTo(...p);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function disc(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  function render() {
    seed = 617;
    const w = canvas.width,
      h = canvas.height,
      s = Math.min(w / 632, h / 548);
    ctx.setTransform(s, 0, 0, s, w / 2, h / 2 + 18 * s);
    ctx.clearRect(-550, -500, 1100, 1000);
    const c = Math.cos(turn),
      u = Math.sin(turn);
    const pos = (x, y, z = 0) => [
      29 * ((c - u) * x - (c + u) * y),
      12.5 * ((c + u) * x + (c - u) * y) - z,
    ];
    const square = (x, y, d, z) => [
      pos(x, y, z),
      pos(x + d, y, z),
      pos(x + d, y + d, z),
      pos(x, y + d, z),
    ];
    const slab = (z) => square(-4.5, -4.5, 9, z);
    const base = -106 * spread,
      middle = 6,
      top = 10 + 125 * spread;
    const hi = [2, 1, 1, 0, 2, 2][current];
    ctx.lineJoin = "round";
    for (let i = -6; i <= 6; i++) {
      line([pos(i, -6, base), pos(i, 6, base)], "#ffffff12", 0.9);
      line([pos(-6, i, base), pos(6, i, base)], "#ffffff12", 0.9);
    }
    for (let x of [-4.5, 4.5])
      for (let y of [-4.5, 4.5]) {
        ctx.setLineDash([3, 5]);
        line([pos(x, y, base - 15), pos(x, y, top + 18)], "#ffffff66", 1);
        ctx.setLineDash([]);
      }
    const slabEdge = (z, color) => {
      let a = slab(z),
        b = slab(z - 6);
      for (let i of [1, 2])
        line([a[i], a[i + 1], b[i + 1], b[i]], "#4e5251", 1, "#202321");
      line(a, color, 1.3, "#212425");
    };
    slabEdge(base, hi === 0 ? orange : "#a2a19a");
    for (let j = 0; j < 68; j++) {
      const y = -4.5 + (9 * j) / 67,
        pts = [];
      for (let i = 0; i < 80; i++) {
        let x = (i * 9) / 79 - 4.5;
        const height =
          Math.sin(x * 1.6 + y * 0.7) +
          Math.cos(x * 0.94 - y * 2.7) +
          0.32 * Math.sin(y * 4 + x * 3);
        pts.push(pos(x, y, base + height * (current === 3 ? 10 : 4)));
      }
      line(
        pts,
        hi === 0 ? (j % 7 ? "#d4d7cebe" : orange) : "#b7b7ad88",
        j % 7 ? 0.72 : 1.55,
      );
    }
    function route(z, axis, col, lw) {
      const pts = [];
      for (let i = 0; i <= 72; i++) {
        const a = -4.45 + (i / 72) * 8.9,
          b = Math.sin(a * 1.06) * 0.83 + 0.18 * a;
        pts.push(axis ? pos(b, a, z) : pos(a, b, z));
      }
      line(pts, col, lw);
    }
    route(base + 2, 0, orange, 2);
    const cube = (x, y, d, z, h, bright) => {
      let a = square(x, y, d, z),
        b = square(x, y, d, z + h);
      for (let q of [1, 2])
        line(
          [a[q], a[q + 1], b[q + 1], b[q]],
          "#151716",
          0.65,
          bright
            ? q === 2
              ? "#ff6026"
              : "#9e3514"
            : q === 1
              ? "#494e4e"
              : "#868b88",
        );
      line(b, "#222424", 0.75, bright ? "#ffb48e" : paper);
      if (h > 15 && d > 0.45)
        for (let k = 4; k < h - 1; k += 4) {
          line(
            [pos(x + d, y + 0.06, z + k), pos(x + d, y + d - 0.06, z + k)],
            "#12141490",
            1.25,
          );
          line(
            [pos(x + 0.07, y + d, z + k), pos(x + d - 0.07, y + d, z + k)],
            "#25262469",
            1,
          );
        }
    };
    slabEdge(middle, hi === 1 ? orange : "#a09e96");
    for (let i = -4; i <= 4; i++) {
      for (let j = -4; j <= 4; j++) {
        line(square(i - 0.45, j - 0.45, 0.9, middle), null, 0, "#444948");
      }
    }
    for (let sum = -8; sum <= 8; sum++)
      for (let i = -4; i <= 4; i++) {
        const j = sum - i;
        if (Math.abs(j) > 4) continue;
        let power = Math.exp(-((i - 1) ** 2 + (j + 1) ** 2) / 6),
          d = random(),
          e = random();
        if (Math.abs(j - Math.sin(i * 1.06) * 0.83 - 0.18 * i) < 0.66) continue;
        if (d < 0.17) continue;
        let h = 4 + e * 16 + power * e * 57;
        if (current === 3) h *= 0.22;
        if (current === 2) h = 6 + Math.floor(h / 8) * 8;
        let size = d > 0.6 ? 0.73 : 0.51;
        cube(
          i - size / 2,
          j - size / 2,
          size,
          middle,
          h,
          hi === 1 && (current === 1 ? i === 0 || i === 1 : (i + j) % 3 === 0),
        );
      }
    route(middle + 2, 0, "#151616", 10);
    route(middle + 3, 0, orange, 5);
    for (let j of [-3.6, -1.7, 0.1, 2.1, 3.8]) {
      const b = Math.sin(j * 1.06) * 0.83 + 0.18 * j;
      disc(...pos(j, b, middle + 3), 4, paper);
    }
    if (spread > 0.04) {
      ctx.globalAlpha = Math.min(1, spread * 1.3);
      line(slab(top), hi === 2 ? "#ff9569" : "#c3c4b8aa", 1, "#1c1f1f89");
      for (let i = -4; i <= 4; i++) {
        line([pos(i, -4.5, top), pos(i, 4.5, top)], "#cbcfc434");
        line([pos(-4.5, i, top), pos(4.5, i, top)], "#cbcfc434");
      }
      ctx.globalAlpha = 1;
    }
    ctx.globalAlpha = 0.35 + spread * 0.65;
    const z = top + 4;
    if (current === 1) {
      const deck = (u, v, h = 0) => pos(u, v, z + 10 + h);
      for (const x of [-2, 2]) {
        for (const y of [-0.38, 0.38]) {
          const [px, py] = deck(x, y),
            [ax, ay] = pos(x, y, middle);
          line(
            [
              [ax, ay],
              [px, py],
            ],
            "#8b8b82",
            3,
          );
          line(
            [
              [px, py],
              [px, py - 78],
            ],
            paper,
            4,
          );
          for (let j = 1; j <= 6; j++)
            for (let d of [-1, 1])
              line(
                [[px, py - 71 + 2 * j], deck(x + j * d * 0.32, y)],
                orange,
                1.3,
              );
          disc(px, py - 78, 3, orange);
        }
        line([deck(x, -0.38, 70), deck(x, 0.38, 70)], paper, 3);
      }
      line(
        [
          deck(-4.4, -0.38),
          deck(4.4, -0.38),
          deck(4.4, 0.38),
          deck(-4.4, 0.38),
        ],
        orange,
        2,
        "#262826",
      );
      ctx.setLineDash([6, 4]);
      line([deck(-4.4, 0), deck(4.4, 0)], paper, 1.5);
      ctx.setLineDash([]);
      for (const y of [-0.38, 0.38])
        line([deck(-4.4, y), deck(4.4, y)], orange, 2);
    } else if (current === 0) {
      for (let i = 0; i < 46; i++) {
        let x = random() * 7.8 - 4,
          y = random() * 2.2 + 1.65,
          a = random() * 6.6 - 2.7,
          b = -random() * 2.5 - 1.6;
        const A = pos(x, y, z),
          B = pos(a, b, z),
          elev = 25 + random() * (current === 0 ? 77 : 15);
        ctx.strokeStyle = i % 4 ? "#ff7339bd" : "#f6efe5ae";
        ctx.lineWidth = i % 4 ? 1.3 : 1;
        ctx.beginPath();
        ctx.moveTo(...A);
        ctx.bezierCurveTo(A[0], A[1] - elev, B[0], B[1] - elev, ...B);
        ctx.stroke();
        disc(...A, 2.3, orange);
        disc(...B, 1.9, paper);
      }
    } else if (current === 2) {
      for (let j = -3; j <= 3; j++) {
        let n = j % 2 === 0;
        line(
          [
            pos(-4, j, z),
            pos(-1, j, z),
            pos(1, n ? j : j + 1, z),
            pos(4, n ? j : j + 1, z),
          ],
          n ? orange : paper,
          1.8,
        );
        for (let k of [-4, -1, 1, 4])
          disc(...pos(k, k <= 0 || n ? j : j + 1, z), 4, n ? orange : paper);
      }
    } else if (current === 3) {
      for (let i = -4; i < 5; i++)
        for (let j = -4; j < 5; j++) {
          const f = random() * 0.48 + 0.26;
          line(
            square(i - 0.36, j - 0.36, f, z),
            i + j === 0 ? orange : paper,
            1.4,
            i + j === 0 ? orange : "#d4d4d52a",
          );
        }
    } else if (current === 4) {
      for (let i = -4; i <= 4; i++)
        for (let j = -4; j <= 4; j++) {
          let height =
            8 + Math.exp(-(i * i + (j - 1) ** 2) / 7) * 100 * random();
          cube(i - 0.17, j - 0.17, 0.34, z, height, height > 34);
        }
    } else {
      let prev = [];
      for (let i = 0; i < 5; i++) {
        let v = [],
          n = [3, 6, 7, 5, 2][i];
        for (let j = 0; j < n; j++) {
          let p = pos(i * 1.9 - 3.8, ((j + 0.5) / n - 0.5) * 7, z + 22);
          v.push(p);
          for (let a of prev)
            line([a, p], random() > 0.84 ? orange : "#ebece67a", 0.9);
        }
        for (let p of v) {
          disc(...p, 6, "#151615");
          disc(...p, 4.3, i === 4 ? orange : paper);
        }
        prev = v;
      }
    }
    ctx.globalAlpha = 1;
    if (spread > 0.67) {
      const label = [
        "[[t:FLOWS]]",
        "[[t:BRIDGE]]",
        "[[t:PIPELINE]]",
        "[[t:PARCELS]]",
        "[[t:COUNTS]]",
        "[[t:CLASSIFIER]]",
      ][current];
      ctx.font = "12px Plex, monospace";
      for (let [idx, txt, Z, dx, dy] of [
        [2, label, top, -280, -245],
        [1, "[[t:BLOCKS]]", middle, 282, -83],
        [0, "[[t:TERRAIN]]", base, -280, 166],
      ]) {
        let p = pos(dx < 0 ? -4.5 : 4.5, dx < 0 ? 2.8 : -2.8, Z),
          qual = idx === hi ? orange : "#b4b5ad";
        let sign = Math.sign(dx);
        line([p, [dx - sign * 78, dy], [dx, dy]], qual, 0.8);
        disc(...p, 5, "#171d20");
        disc(...p, 2.8, qual);
        const labelWidth = ctx.measureText(txt).width + 14;
        const left = dx < 0 ? dx - 7 : dx - labelWidth + 7;
        ctx.fillStyle = "#191f22";
        ctx.fillRect(left, dy - 24, labelWidth, 20);
        ctx.strokeStyle = idx === hi ? orange : "#465256";
        ctx.strokeRect(left, dy - 24, labelWidth, 20);
        ctx.fillStyle = qual;
        ctx.textAlign = dx < 0 ? "left" : "right";
        ctx.fillText(txt, dx, dy - 10);
      }
    }
  }
  let opened = true;
  function animate(now) {
    raf = 0;
    const dest = opened ? reveal : 0;
    spread += reduceMotion.matches ? dest - spread : (dest - spread) * 0.16;
    turn += reduceMotion.matches ? target - turn : (target - turn) * 0.14;
    render();
    if (Math.abs(turn - target) > 0.001 || Math.abs(spread - dest) > 0.001)
      queue();
  }
  function queue() {
    if (!raf) raf = requestAnimationFrame(animate);
  }
  function measure() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, Math.max(1.5, devicePixelRatio));
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    scrollEffect();
  }
  function scrollEffect() {
    const r = canvas.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight - r.top) / Math.min(r.height, innerHeight);
    reveal = reduceMotion.matches
      ? 1
      : Math.max(0.025, Math.min(1, (p - 0.08) / 0.65));
    queue();
  }
  function choose(i) {
    if (current!==i && !reduceMotion.matches && opened) {
      turn += (i>current ? -.10 : .10);
      spread *= .72;
    }
    current = i;
    canvas.setAttribute(
      "aria-label",
      [
        "[[t:Illustrative trip flows]]",
        "[[t:Bridge deck and towers]]",
        "[[t:Data pipeline]]",
        "[[t:Land parcels]]",
        "[[t:Data columns]]",
        "[[t:Classification network]]",
      ][i] + "[[t: above city blocks and terrain]]",
    );
    choices.forEach((b, k) => {
      b.setAttribute("aria-pressed", k === i);
      b.classList.toggle(
        "related",
        !!panels[i].querySelector('[data-link="' + k + '"]'),
      );
      panels[k].hidden = k !== i;
      panels[k].classList.toggle("enter", i === k);
    });
    queue();
  }
  choices.forEach((b, i) => (b.onclick = () => choose(i)));
  all("[data-link]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = Number(b.dataset.link);
        choose(id);
        if (innerWidth > 700) choices[id].focus({ preventScroll: true });
        else {
          panels[id].focus({ preventScroll: true });
          figure.scrollIntoView({ block: "start" });
        }
      }),
  );
  toggle.onclick = () => {
    opened = !opened;
    reveal = 1;
    toggle.setAttribute("aria-pressed", opened);
    toggle.lastElementChild.textContent = opened
      ? "[[t:Merge layers]]"
      : "[[t:Separate layers]]";
    queue();
  };
  canvas.onpointermove = (e) => {
    if (reduceMotion.matches) return;
    const rect = canvas.getBoundingClientRect();
    target = ((e.clientX - rect.left) / rect.width - 0.5) * 0.49;
    queue();
  };
  canvas.onpointerleave = canvas.onpointercancel = () => {
    target = 0;
    queue();
  };
  new ResizeObserver(measure).observe(canvas);
  addEventListener("scroll", scrollEffect, { passive: true });
  reduceMotion.addEventListener("change", scrollEffect);
  document.fonts.ready.then(measure);
  choose(0);
  measure();
  const modal = $("#caseDialog");
  all("[data-open]").forEach(
    (btn) =>
      (btn.onclick = () => {
        const index = Number(btn.dataset.open);
        all(".caseBody").forEach((el, k) => (el.hidden = index !== k));
        const pic = all(".caseBody")[index].querySelector(".art");
        if (!pic.firstChild)
          pic.append(
            all(".projects .art")[index].querySelector("svg").cloneNode(true),
          );
        modal.setAttribute("aria-labelledby", "caseTitle" + index);
        modal.showModal();
        modal.scrollTop = 0;
      }),
  );
  $("#closeCase").onclick = () => modal.close();
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
})();
