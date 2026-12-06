import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { covers, sheetHeight, sheetImages, sheetWidth } from "./folio-covers";

const springStrength = 70;
const damping = 12.5;

function pageTexture(vertical: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#efe7d6";
  context.fillRect(0, 0, 256, 256);
  for (let line = 0; line < 256; line += 2) {
    context.fillStyle = `rgba(105, 71, 44, ${0.05 + ((line * 13) % 23) / 190})`;
    if (vertical) context.fillRect(line, 0, 1, 256);
    else context.fillRect(0, line, 256, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function advanceSpring(
  spring: { position: number; velocity: number },
  target: number,
  step: number,
) {
  spring.velocity +=
    ((target - spring.position) * springStrength - spring.velocity * damping) * step;
  spring.position += spring.velocity * step;
}

export function mountFolioScene(
  stage: HTMLElement,
  canvas: HTMLCanvasElement,
  onReady: () => void,
  onFallback: () => void,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  context.pixelStorei(context.UNPACK_FLIP_Y_WEBGL, false);
  context.pixelStorei(context.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(19.5, 1, 0.1, 100);
  camera.position.set(3.6, 2.15, 7.4);
  camera.lookAt(-1.4, 0.05, -0.6);

  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const lighting = pmrem.fromScene(environment, 0.04);
  scene.environment = lighting.texture;
  environment.dispose();
  pmrem.dispose();

  const key = new THREE.DirectionalLight("#fff3e4", 2.4);
  key.position.set(-4, 6, 6);
  const rim = new THREE.DirectionalLight("#bfd2ff", 1.1);
  rim.position.set(6, 3, -4);
  scene.add(key, rim, new THREE.AmbientLight("#fff", 0.12));

  const geometry = new THREE.BoxGeometry(1, 1.5, 0.2);
  const edges = [pageTexture(false), pageTexture(true)];
  const [foreEdge, topEdge] = edges.map(
    (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.9, envMapIntensity: 0.55 }),
  );
  let loadFailed = false;
  const loader = new THREE.TextureLoader();
  const atlases = sheetImages.map((url) =>
    loader.load(url, undefined, undefined, () => {
      loadFailed = true;
      cancelAnimationFrame(frame);
      onFallback();
    }),
  );

  const books = covers.map((cover, index) => {
    const texture = atlases[cover.sheetIndex].clone();
    texture.repeat.set(cover.width / sheetWidth, cover.height / sheetHeight);
    texture.offset.set(cover.x / sheetWidth, 1 - (cover.y + cover.height) / sheetHeight);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const color = new THREE.Color(cover.color).multiplyScalar(0.62);
    const spine = new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.55,
      clearcoat: 0.3,
      envMapIntensity: 0.55,
    });
    const front = new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.42,
      clearcoat: 0.55,
      clearcoatRoughness: 0.35,
      envMapIntensity: 0.55,
    });
    const back = new THREE.MeshStandardMaterial({ color, roughness: 0.6, envMapIntensity: 0.55 });
    const mesh = new THREE.Mesh(geometry, [foreEdge, spine, topEdge, topEdge, front, back]);
    const group = new THREE.Group();
    group.position.set(1.55 - 0.5 * index, -1.12, 0.9 - 0.2 * index);
    group.rotation.y = 0.32;
    group.add(mesh);
    scene.add(group);

    return {
      mesh,
      group,
      texture,
      materials: [spine, front, back],
      lift: { position: -3, velocity: 0 },
      forward: { position: 0, velocity: 0 },
      screen: new THREE.Vector2(),
    };
  });

  const pointer = new THREE.Vector2();
  const point = new THREE.Vector3();
  const touch = window.matchMedia("(pointer: coarse)");
  let width = 1;
  let height = 1;
  let hasPointer = false;
  let lastMovement = 0;
  let elapsed = 0;
  let previousFrame = 0;
  let frame = 0;
  let visible = false;
  let playing = true;
  let ready = false;

  const resize = new ResizeObserver(() => {
    width = Math.max(stage.clientWidth, 1);
    height = Math.max(stage.clientHeight, 1);
    camera.aspect = width / height;
    camera.fov = width < height ? 40 : 19.5;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (ready && !playing && !context.isContextLost()) renderer.render(scene, camera);
  });
  resize.observe(stage);

  function animate(now: number) {
    const dt = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0;
    previousFrame = now;
    frame = requestAnimationFrame(animate);

    if (!atlases.every((atlas) => atlas.image)) return;
    elapsed += dt;

    const bookCount = books.length;
    for (const book of books) {
      point.set(0, 0.1, 0);
      book.group.localToWorld(point).project(camera);
      book.screen.set(((point.x + 1) * width) / 2, ((1 - point.y) * height) / 2);
    }

    const idle = touch.matches || now - lastMovement > 4000;
    if (idle) {
      const start = books[29].screen;
      const end = books[1].screen;
      const progress = (Math.sin(elapsed * 0.45) + 1) / 2;
      pointer.lerpVectors(start, end, progress);
    }

    const spread = Math.max(width, height) * 0.085;
    books.forEach((book, index) => {
      const dx = book.screen.x - pointer.x;
      const dy = (book.screen.y - pointer.y) * 0.55;
      const lift =
        idle || hasPointer ? 0.78 * Math.exp(-(dx * dx + dy * dy) / (spread * spread)) : 0;
      const introduced = elapsed > 0.25 + (bookCount - index) * 0.035;
      for (let step = 0; step < 4; step++) {
        advanceSpring(book.lift, introduced ? lift : -3, dt / 4);
        advanceSpring(book.forward, introduced ? lift * 0.35 : 0, dt / 4);
      }
      book.mesh.position.set(0, book.lift.position, book.forward.position);
      book.mesh.rotation.x = -book.lift.velocity * 0.012;
    });

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  }

  function updateAnimation() {
    cancelAnimationFrame(frame);
    previousFrame = 0;
    if (playing && visible && !loadFailed && !document.hidden && !context?.isContextLost()) {
      frame = requestAnimationFrame(animate);
    }
  }

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  });
  visibility.observe(stage);

  function move(event: PointerEvent) {
    const rect = stage.getBoundingClientRect();
    pointer.set(event.clientX - rect.left, event.clientY - rect.top);
    lastMovement = performance.now();
    hasPointer = event.pointerType !== "touch";
  }

  function leave() {
    hasPointer = false;
    lastMovement = performance.now();
  }

  function contextLost(event: Event) {
    event.preventDefault();
    updateAnimation();
    onFallback();
  }

  function contextRestored() {
    if (!playing && ready) {
      renderer.render(scene, camera);
      onReady();
    } else {
      ready = false;
      updateAnimation();
    }
  }

  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", leave);
  window.addEventListener("blur", leave);
  document.addEventListener("visibilitychange", updateAnimation);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);

  return {
    setPlaying(value: boolean) {
      playing = value;
      lastMovement = performance.now();
      updateAnimation();
    },
    dispose() {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      document.removeEventListener("visibilitychange", updateAnimation);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", contextRestored);
      for (const book of books) {
        book.texture.dispose();
        book.materials.forEach((material) => material.dispose());
      }
      atlases.forEach((texture) => texture.dispose());
      edges.forEach((texture) => texture.dispose());
      foreEdge.dispose();
      topEdge.dispose();
      lighting.dispose();
      geometry.dispose();
      renderer.dispose();
    },
  };
}
