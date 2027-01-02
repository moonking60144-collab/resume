function initLoop({ phases, projects, labels }) {
  const root = document.getElementById("wyden-loop");
  const one = (selector) => root.querySelector(selector);
  const themeButton = one(".theme");
  const loop = one(".loop");
  const marker = one(".trace");
  const ctx = one("canvas").getContext("2d");
  const printing = matchMedia("print");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const numbering = (i) => String(i + 1).padStart(2, "0");

  // 角度以 π/4 為單位。左環理解與設計，右環實作與驗證。
  const { PI: pi, sin, cos } = Math;
  const nodes = [
    { id: "understand", position: "u", angle: (-3 * pi) / 4 },
    { id: "explore", position: "l", angle: -pi / 2 },
    { id: "design", position: "d", angle: -pi / 4 },
    { id: "build", position: "u", angle: pi / 4 },
    { id: "verify", position: "r", angle: pi / 2 },
    { id: "improve", position: "d", angle: (3 * pi) / 4 },
  ];
  let state = { step: 0, project: 0, mode: "dark" };

  function makeButton(text, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", onClick);
    return button;
  }

  const projectButtons = projects.map(({ name }, i) => {
    const button = makeButton(name, () => change({ project: i }));
    button.dataset.case = i;
    one(".switcher").append(button);
    return button;
  });

  // 共用 540 × 358 的座標系，確保曲線、節點和移動的小圓點同步縮放。
  function pointAt(t) {
    return [270 + 225 * sin(t) * (1 - 0.15 * cos(t) ** 2), 179 - 89 * sin(2 * t)];
  }

  function bandPoint(t, b) {
    const [x, y] = pointAt(t);
    const dx = 225 * cos(t) * (0.85 + 0.45 * sin(t) ** 2),
      dy = -178 * cos(2 * t),
      m = Math.hypot(dx, dy);
    const r = 2 * t + 0.45 + 0.37 * sin(3 * t);
    const transverse = 29 * b * cos(r) + 8 * sin(pi * b) * sin(2 * t - 0.3) + 4 * b * sin(5 * t);
    const longitudinal = 11 * b * sin(r) + 4 * (1 - b * b) * cos(t + 0.95);
    return [x + (dx * longitudinal - dy * transverse) / m, y + (dy * longitudinal + dx * transverse) / m];
  }

  function drawLoop() {
    const night = state.mode === "dark" && !printing.matches;
    ctx.setTransform(3, 0, 0, 3, 0, 0);
    ctx.clearRect(0, 0, 540, 358);
    const paint = ctx.createLinearGradient(12, 0, 528, 0);
    const colors = night
      ? ["#52f1dd", "#4cdbff", "#5191ff", "#807afe", "#cb97ff"]
      : ["#018a94", "#009fd2", "#1253df", "#4436cb", "#9c51df"];
    colors.forEach((c, i) => paint.addColorStop(i / 4, c));
    const paper = getComputedStyle(root).backgroundColor;
    function curve(a, b, u, reverse = false) {
      const n = Math.round((230 * (b - a)) / pi);
      for (let i = 0; i <= n; i++) {
        const t = a + (b - a) * (reverse ? 1 - i / n : i / n);
        const p = bandPoint(t, u);
        ctx.lineTo(p[0], p[1]);
      }
    }
    function bundle(a, b, front) {
      // 在交叉處先遮住下層線束，形成上、下兩面的穿插。
      if (front) {
        ctx.beginPath();
        curve(-0.32, 0.32, -1.06);
        curve(-0.32, 0.32, 1.06, true);
        ctx.closePath();
        ctx.fillStyle = paper;
        ctx.fill();
        ctx.strokeStyle = paper;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      const strands = Math.min(16, Math.max(11, Math.round(loop.clientWidth / 29)));
      for (let i = -strands; i <= strands; i++) {
        const u = i / strands;
        ctx.beginPath();
        curve(a, b, u);
        ctx.strokeStyle = paint;
        ctx.lineWidth = ((0.78 + 0.55 * Math.abs(u) ** 3) * 16) / strands;
        ctx.globalAlpha = (front ? 0.94 : 0.74) * (0.68 + 0.32 * (0.5 + 0.5 * cos(u * 6 + 0.9)));
        ctx.stroke();
      }
      for (const u of [-1.22, 1.22]) {
        ctx.beginPath();
        curve(a, b, u);
        ctx.strokeStyle = paint;
        ctx.lineWidth = 0.72;
        ctx.globalAlpha = 0.48;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    bundle(pi / 2, 1.5 * pi, false);
    bundle(-pi / 2, pi / 2, true);
  }

  const spots = nodes.map(({ id, position, angle }, i) => {
    const phase = phases[id];
    const button = makeButton("", () => change({ step: i }));
    const [x, y] = pointAt(angle);
    button.className = "spot " + position;
    button.style.setProperty("--x", (x * 100) / 540 + "%");
    button.style.setProperty("--y", (y * 100) / 358 + "%");
    button.setAttribute("aria-label", [numbering(i), phase.zh, phase.en].join(" "));
    const pin = document.createElement("i");
    pin.className = "pin";
    const tag = document.createElement("span");
    tag.className = "tag";
    const number = document.createElement("span");
    number.textContent = numbering(i);
    const label = document.createElement("em");
    label.textContent = phase.short;
    tag.append(number, label);
    button.append(pin, tag);
    loop.append(button);
    return button;
  });

  function setTheme() {
    const night = state.mode === "dark";
    document.documentElement.style.colorScheme = state.mode;
    themeButton.dataset.night = night ? "1" : "0";
    themeButton.setAttribute("aria-label", night ? labels.toLight : labels.toDark);
    drawLoop();
  }

  let flight = 0;
  function travel(from, to) {
    cancelAnimationFrame(flight);
    marker.hidden = true;
    if (reduceMotion.matches || from === to) return;
    const start = performance.now();
    const initial = nodes[from].angle;
    let turn = nodes[to].angle - initial;
    if (turn > pi) turn -= 2 * pi;
    if (turn < -pi) turn += 2 * pi;
    const duration = 220 + 120 * Math.abs(turn);
    function frame(now) {
      const amount = Math.min(1, Math.max(0, (now - start) / duration));
      if (amount >= 1) {
        marker.hidden = true;
        return;
      }
      const [x, y] = pointAt(initial + turn * (0.5 - 0.5 * cos(pi * amount)));
      marker.hidden = false;
      marker.style.left = (x / 540) * 100 + "%";
      marker.style.top = (y / 358) * 100 + "%";
      flight = requestAnimationFrame(frame);
    }
    flight = requestAnimationFrame(frame);
  }

  function render() {
    const { step, project } = state;
    const phaseId = nodes[step].id;
    const phase = phases[phaseId];
    const story = projects[project][phaseId];
    spots.forEach((button, i) => button.setAttribute("aria-pressed", String(step === i)));
    projectButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(project === i)));
    one(".stage em").textContent = phase.en;
    one(".stage span").textContent = phase.zh;
    one(".count b").textContent = numbering(step);
    one(".story h3").textContent = story.title;
    one(".detail p").textContent = story.body;
    const link = one(".read-case");
    link.href = "#" + projects[project].id;
    link.setAttribute("aria-label", "閱讀 " + projects[project].name + " 完整案例");
  }

  function change(updates) {
    const prev = state;
    state = { ...state, ...updates };
    render();
    if (state.step !== prev.step) travel(prev.step, state.step);
    if (prev.mode !== state.mode) setTheme();
    if (
      !reduceMotion.matches &&
      (prev.step !== state.step || prev.project !== state.project)
    ) {
      one(".story").animate(
        [
          { opacity: 0.4, transform: "translateY(3px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 220, easing: "ease-out" }
      );
    }
  }

  root.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = (state.step + Number(button.dataset.go) + nodes.length) % nodes.length;
      change({ step });
    });
  });
  themeButton.addEventListener("click", () => change({ mode: state.mode === "dark" ? "light" : "dark" }));
  printing.addEventListener("change", drawLoop);

  render();
  setTheme();
  new ResizeObserver(() => {
    if (loop.clientWidth > 0) drawLoop();
  }).observe(loop);
}

const viewer = document.querySelector('dialog');
const preview = viewer.querySelector('img');
for (const link of document.querySelectorAll('a[data-zoom]')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    preview.alt = link.querySelector('img').alt;
    preview.src = link.href;
    viewer.querySelector('a').href = link.href;
    viewer.showModal();
  });
}
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
