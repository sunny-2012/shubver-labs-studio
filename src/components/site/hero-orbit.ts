type Options = { grid: boolean; paused: boolean; active: number | null };
export function mountOrbit(stage: HTMLElement, options: () => Options) {
  const nodes = Array.from(stage.querySelectorAll<HTMLElement>(".hero-book"));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const states = nodes.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, rz: 0, vr: 0, scale: 0.15, vs: 0 }));
  let width = 1,
    height = 1,
    bookWidth = 1,
    phase = 0,
    phaseVelocity = 0;
  let mouseX = 0.5,
    mouseY = 0.5,
    previous = 0,
    elapsed = 0,
    frame = 0,
    visible = false;
  let drag: {
    index: number;
    id: number;
    x: number;
    y: number;
    time: number;
    moved: number;
    vx: number;
    vy: number;
  } | null = null;
  let suppressClick = false;
  let spinX: number | null = null;
  let path: { x: number; y: number; length: number }[] = [];
  let perimeter = 1;

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    bookWidth = nodes[0].offsetWidth;
    path = [];
    let length = 0;
    for (let i = 0; i <= 720; i++) {
      const angle = (i / 720) * Math.PI * 2;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      const x = Math.sign(c) * Math.sqrt(Math.abs(c)) * width * (width < 760 ? 0.58 : 0.42);
      const y = Math.sign(s) * Math.sqrt(Math.abs(s)) * height * 0.38;
      if (i) length += Math.hypot(x - path[i - 1].x, y - path[i - 1].y);
      path.push({ x, y, length });
    }
    perimeter = length;
    draw(performance.now());
  }
  function point(fraction: number) {
    const distance = (((fraction % 1) + 1) % 1) * perimeter;
    let low = 0,
      high = path.length - 1;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (path[mid].length < distance) low = mid + 1;
      else high = mid;
    }
    return path[low];
  }
  function draw(now: number) {
    if (!path.length) return;
    const dt = Math.min(previous ? (now - previous) / 1000 : 0.016, 0.033);
    previous = now;
    const { grid, paused, active } = options();
    const still = motion.matches || paused;
    if (!still) {
      elapsed += dt;
      phase += dt * (0.035 + phaseVelocity);
      phaseVelocity *= Math.pow(0.93, dt * 60);
    }
    nodes.forEach((node, index) => {
      const state = states[index];
      const p = point(phase / (Math.PI * 2) + index / nodes.length);
      let x = width / 2 + p.x,
        y = height * 0.53 + p.y;
      let scale = 1;
      const tilt = [-16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7][index];
      let rz = tilt;
      if (grid) {
        const columns = width < 760 ? 3 : 6;
        const row = Math.floor(index / columns);
        scale = width < 760 ? 0.67 : 0.76;
        x =
          width / 2 +
          ((index % columns) - (columns - 1) / 2) * bookWidth * (width < 760 ? 0.95 : 1.02);
        y =
          height * (width < 760 ? 0.56 : 0.68) +
          (row - (nodes.length / columns - 1) / 2) * bookWidth * scale * 1.5;
        rz = 0;
      } else if (p.y < 0 && Math.abs(p.x) < width * 0.2) {
        y -= height * 0.08;
        scale = 0.75;
      }
      if (!still) {
        x += (mouseX - 0.5) * -25;
        y += (mouseY - 0.5) * -18 + Math.sin(elapsed * 0.7 + index * 1.7) * 5;
      }
      const hovered = node.matches(":hover, :focus-visible");
      if (hovered) {
        scale *= 1.07;
        rz *= 0.45;
      }
      if (active !== null) scale *= 0.85;
      if (elapsed < 0.25 + index * 0.07 && !still) {
        x = width / 2;
        y = height / 2;
        scale = 0.15;
      }
      if (drag?.index === index) {
        x = drag.x;
        y = drag.y;
        state.x = x;
        state.y = y;
        state.vx = 0;
        state.vy = 0;
        scale = 1.1;
        rz += drag.vx * 0.015;
      }
      if (still) {
        state.x = x;
        state.y = y;
        state.scale = scale;
        state.rz = rz;
      } else
        for (let step = 0; step < 4; step++) {
          const h = dt / 4;
          state.vx += ((x - state.x) * 120 - state.vx * 17) * h;
          state.vy += ((y - state.y) * 120 - state.vy * 17) * h;
          state.vr += ((rz - state.rz) * 120 - state.vr * 18) * h;
          state.vs += ((scale - state.scale) * 170 - state.vs * 21) * h;
          state.x += state.vx * h;
          state.y += state.vy * h;
          state.rz += state.vr * h;
          state.scale += state.vs * h;
        }
      node.style.transform = `translate3d(${state.x - bookWidth / 2}px,${state.y - (bookWidth * 1.327) / 2}px,${hovered ? 70 : 0}px) rotateZ(${state.rz}deg) rotateX(${still ? 0 : (mouseY - 0.5) * -16}deg) rotateY(${still ? -8 : (mouseX - 0.5) * 22}deg) scale(${state.scale})`;
      node.style.opacity = elapsed < 0.25 + index * 0.07 && !still ? "0" : "1";
      node.style.zIndex = hovered ? "3" : "1";
    });
  }
  function tick(now: number) {
    draw(now);
    frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function move(event: PointerEvent) {
    const r = stage.getBoundingClientRect();
    mouseX = (event.clientX - r.left) / width;
    mouseY = (event.clientY - r.top) / height;
    if (spinX !== null) {
      phaseVelocity = (event.clientX - spinX) * 0.025;
      phase += (event.clientX - spinX) * 0.004;
      spinX = event.clientX;
    }
    if (!drag) return;
    const x = event.clientX - r.left,
      y = event.clientY - r.top;
    const dt = Math.max(0.016, (event.timeStamp - drag.time) / 1000);
    drag.vx = (x - drag.x) / dt;
    drag.vy = (y - drag.y) / dt;
    drag.moved += Math.hypot(x - drag.x, y - drag.y);
    drag.x = x;
    drag.y = y;
    drag.time = event.timeStamp;
  }
  function down(event: PointerEvent) {
    if (event.button !== 0 || motion.matches || options().paused) return;
    const node = (event.target as HTMLElement).closest<HTMLElement>(".hero-book");
    if (!node) {
      spinX = event.clientX;
      stage.setPointerCapture(event.pointerId);
      return;
    }
    const r = stage.getBoundingClientRect();
    drag = {
      index: nodes.indexOf(node),
      id: event.pointerId,
      x: event.clientX - r.left,
      y: event.clientY - r.top,
      time: event.timeStamp,
      moved: 0,
      vx: 0,
      vy: 0,
    };
    node.setPointerCapture(event.pointerId);
  }
  function up(event: PointerEvent) {
    spinX = null;
    if (!drag || drag.id !== event.pointerId) return;
    suppressClick = drag.moved > 6;
    states[drag.index].vx = drag.vx;
    states[drag.index].vy = drag.vy;
    drag = null;
  }
  function click(event: MouseEvent) {
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  }
  function wheel(event: WheelEvent) {
    if (!motion.matches && !options().paused) phaseVelocity += event.deltaY * 0.00009;
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  });
  observer.observe(stage);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerdown", down);
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
  stage.addEventListener("click", click, true);
  stage.addEventListener("wheel", wheel, { passive: true });
  document.addEventListener("visibilitychange", start);
  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    observer.disconnect();
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerdown", down);
    stage.removeEventListener("pointerup", up);
    stage.removeEventListener("pointercancel", up);
    stage.removeEventListener("click", click, true);
    stage.removeEventListener("wheel", wheel);
    document.removeEventListener("visibilitychange", start);
  };
}
