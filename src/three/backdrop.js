import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createLaptop } from "./laptop.js";

/*
 * Where the laptop sits for each section marked data-pose="name".
 * x, y: position in the window, 0 to 1. size: share of window height.
 * turn, tilt: rotation in radians. open: lid, 0 shut to 1 open.
 * light: brightness. smoke: teal smoke amount.
 */
const POSES = {
  hero: { x: 0.71, y: 0.4, size: 0.56, turn: -0.42, tilt: 0.2, open: 1, light: 1, smoke: 1 },
  about: { x: 0.08, y: 0.5, size: 0.8, turn: 0.75, tilt: 0.15, open: 1, light: 0.6, smoke: 0 },
  services: { x: 0.9, y: 0.5, size: 0.7, turn: -0.7, tilt: 0.2, open: 1, light: 0.7, smoke: 0 },
  work: { x: 0.5, y: 0.45, size: 0.95, turn: 0, tilt: 0.3, open: 0.22, light: 0.4, smoke: 0 },
  tech: { x: 0.5, y: 0.52, size: 0.4, turn: -0.25, tilt: 0.2, open: 1, light: 1, smoke: 0.35 },
  contact: { x: 0.23, y: 0.5, size: 0.52, turn: 0.45, tilt: 0.2, open: 1, light: 1, smoke: 0 },
  form: { x: 0.23, y: 0.5, size: 0.52, turn: 0.45, tilt: 0.2, open: 1, light: 1, smoke: 0 },
  quiet: { x: 0.95, y: 0.6, size: 0.7, turn: -0.8, tilt: 0.2, open: 1, light: 0.22, smoke: 0 },
};
const NARROW = {
  hero: { x: 0.5, y: 0.41, size: 0.24, turn: -0.3 },
  about: { x: 0.1, y: 0.2, size: 0.34, light: 0.4 },
  services: { x: 0.85, y: 0.2, size: 0.3, light: 0.35 },
  work: { size: 0.4 },
  tech: { size: 0.24, y: 0.54, light: 0.3 },
  contact: { x: 0.5, y: 0.22, size: 0.24, light: 0.35 },
  form: { x: 0.5, y: 0.22, size: 0.24, light: 0.08 },
  quiet: { size: 0.34, light: 0.2 },
};

const KEYS = Object.keys(POSES.hero);
const CAMERA_Z = 12;
const FOV = 30;
const VIEW_HEIGHT = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));

const SMOKE = /* glsl */ `
  uniform float time, amount, aspect;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
    return v;
  }
  void main() {
    vec2 p = vec2((vUv.x - 1.0) * aspect, vUv.y) * 1.7;
    vec2 warp = vec2(fbm(p + time * 0.04), fbm(p + 5.2 - time * 0.03));
    float n = fbm(p + warp * 2.4);
    // Thin bright strands inside a soft cloud.
    float strands = pow(1.0 - abs(2.0 * fract(n * 3.0) - 1.0), 5.0);
    float cloud = smoothstep(0.35, 0.85, n);
    float right = smoothstep(max(0.35, 1.0 - 1.1 / aspect), 1.0, vUv.x);
    vec3 color = vec3(0.02, 0.4, 0.48) * cloud + vec3(0.2, 0.85, 0.95) * strands * cloud;
    gl_FragColor = vec4(color * right * amount, 1.0);
  }`;

/** Blends the poses of the two sections nearest the middle of the window. */
function currentPose(narrow) {
  const pose = (el) => ({ ...POSES[el.dataset.pose], ...(narrow && NARROW[el.dataset.pose]) });
  const middle = window.innerHeight / 2;
  let above = null;
  let below = null;
  for (const el of document.querySelectorAll("[data-pose]")) {
    const box = el.getBoundingClientRect();
    // A tall section holds its pose until its edge is near the middle.
    const hold = Math.max(0, box.height / 2 - middle);
    const center = box.top + box.height / 2;
    if (center - hold <= middle) above = { el, at: Math.min(center + hold, middle) };
    else if (!below) below = { el, at: center - hold };
  }
  if (!above && !below) return POSES.quiet;
  if (!above) return pose(below.el);
  if (!below) return pose(above.el);
  const t = THREE.MathUtils.smoothstep((middle - above.at) / (below.at - above.at), 0, 1);
  const a = pose(above.el);
  const b = pose(below.el);
  return Object.fromEntries(KEYS.map((k) => [k, a[k] + (b[k] - a[k]) * t]));
}

export function mountBackdrop(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor("#000000");
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const view = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
  view.position.z = CAMERA_Z;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.02);
  scene.environment = environment.texture;
  pmrem.dispose();

  const lights = [
    ["#ffffff", 3, [-4, 5, 5]],
    ["#38c6d6", 2.8, [6, 2, 1]],
    ["#8fa3ad", 2.5, [-5, 1, -3]],
  ].map(([color, power, position]) => {
    const light = new THREE.DirectionalLight(color, power);
    light.position.set(...position);
    scene.add(light);
    return { light, power };
  });

  const laptop = createLaptop();
  const model = laptop.object;
  scene.add(model);

  const uniforms = { time: { value: 0 }, amount: { value: 0 }, aspect: { value: 1 } };
  const smoke = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",
      fragmentShader: SMOKE,
      depthTest: false,
      depthWrite: false,
    }),
  );
  smoke.frustumCulled = false;
  smoke.renderOrder = -1;
  scene.add(smoke);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  let now = null;
  let last = 0;
  let frame = 0;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    view.aspect = w / h;
    view.updateProjectionMatrix();
    schedule();
  }

  function tick(ms) {
    frame = 0;
    const moving = !still.matches;
    const dt = Math.min((ms - last) / 1000, 0.1);
    last = ms;
    const target = currentPose(window.innerWidth < 768);
    const ease = moving && now ? 1 - Math.exp(-dt * 6) : 1;
    now ??= { ...target };
    KEYS.forEach((k) => (now[k] += (target[k] - now[k]) * ease));
    tilt.x += ((moving ? pointer.x : 0) - tilt.x) * ease;
    tilt.y += ((moving ? pointer.y : 0) - tilt.y) * ease;

    const t = moving ? ms / 1000 : 0;
    model.position.set(
      (now.x - 0.5) * VIEW_HEIGHT * view.aspect,
      (0.5 - now.y) * VIEW_HEIGHT + Math.sin(t * 0.8) * 0.04,
      0,
    );
    model.scale.setScalar((now.size * VIEW_HEIGHT) / 2.4);
    model.rotation.set(now.tilt + tilt.y * 0.22, now.turn + tilt.x * 0.4, Math.sin(t * 0.5) * 0.015);

    scene.environmentIntensity = 0.32 * now.light;
    lights.forEach(({ light, power }) => (light.intensity = power * now.light));
    laptop.update(t, now.light, now.open);
    uniforms.time.value = t;
    uniforms.amount.value = now.smoke;
    uniforms.aspect.value = view.aspect;
    smoke.visible = now.smoke > 0.01;

    renderer.render(scene, view);
    if (moving) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const onPointer = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  still.addEventListener("change", schedule);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  // Page content changing height also moves the sections.
  observer.observe(document.body);

  return () => {
    cancelAnimationFrame(frame);
    frame = -1;
    observer.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", schedule);
    still.removeEventListener("change", schedule);
    scene.traverse((o) => o.geometry?.dispose());
    laptop.dispose();
    environment.dispose();
    renderer.dispose();
  };
}
