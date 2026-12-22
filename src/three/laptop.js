import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const WIDTH = 3.2;
const DEPTH = 2.15;
const OPEN_ANGLE = 1.88;

// The file on the screen: each line is a list of [text, colour] pairs.
const C = { key: "#ff8f7a", name: "#7fdbe6", text: "#e6ecee", str: "#a8dd9a", dim: "#64757a" };
const entry = (key, value) => [["  " + key, C.name], [": ", C.text], [`"${value}"`, C.str], [",", C.text]];
const list = (key, values) => [
  ["  " + key, C.name],
  [": [", C.text],
  ...values.flatMap((v, i) => [[i ? ", " : "", C.text], [`"${v}"`, C.str]]),
  ["],", C.text],
];
const CODE = [
  [["// Hello, world", C.dim]],
  [["const ", C.key], ["engineer", C.name], [" = {", C.text]],
  entry("name", "Keng Puthearith"),
  entry("based", "Phnom Penh, Cambodia"),
  entry("studies", "Computer Science"),
  list("builds", ["web", "mobile"]),
  list("stack", ["React", "Node.js", "Flutter"]),
  entry("openTo", "internships"),
  [["};", C.text]],
  [],
  [["export default ", C.key], ["engineer", C.name], [";", C.text]],
];
const CODE_LENGTH = CODE.flat().reduce((n, [text]) => n + text.length, 0);

/** Draws the code editor with the first `count` characters typed. */
function drawEditor(ctx, count, caret) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = "#071013";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#0e1c20";
  ctx.fillRect(0, 0, w, 64);
  ctx.fillStyle = "#071013";
  ctx.fillRect(28, 12, 270, 52);
  ctx.textBaseline = "middle";
  ctx.font = "26px Consolas, Menlo, monospace";
  ctx.fillStyle = C.text;
  ctx.fillText("engineer.js", 56, 40);

  ctx.font = "36px Consolas, Menlo, monospace";
  const char = ctx.measureText("0").width;
  let left = count;
  let cursor = null;
  CODE.forEach((line, row) => {
    const y = 122 + row * 58;
    ctx.fillStyle = "#3d5157";
    ctx.fillText(String(row + 1).padStart(2), 28, y);
    let x = 104;
    for (const [text, color] of line) {
      if (left <= 0) break;
      const part = text.slice(0, left);
      ctx.fillStyle = color;
      ctx.fillText(part, x, y);
      x += part.length * char;
      left -= part.length;
      cursor = [x, y];
    }
  });
  if (caret) {
    const [x, y] = cursor ?? [104, 122];
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 3, y - 22, 4, 44);
  }
}

function slab(w, d, h, radius, material) {
  const x = w / 2 - radius;
  const z = d / 2 - radius;
  const shape = new THREE.Shape();
  shape.absarc(x, z, radius, 0, Math.PI / 2);
  shape.absarc(-x, z, radius, Math.PI / 2, Math.PI);
  shape.absarc(-x, -z, radius, Math.PI, Math.PI * 1.5);
  shape.absarc(x, -z, radius, Math.PI * 1.5, Math.PI * 2);
  const bevel = Math.min(0.02, h / 3);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: h - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel,
    bevelOffset: -bevel, bevelSegments: 4, curveSegments: 16,
  });
  geometry.translate(0, 0, -h / 2 + bevel);
  geometry.rotateX(Math.PI / 2);
  return new THREE.Mesh(geometry, material);
}

function keyboard(material) {
  // Key widths per row; every row fills the same total width.
  const rows = [
    [...Array(13).fill(1), 1.6],
    [1.6, ...Array(13).fill(1)],
    [1.9, ...Array(11).fill(1), 1.9],
    [2.4, ...Array(10).fill(1), 2.4],
    [1.2, 1.2, 1.2, 1.4, 5.2, 1.4, 1, 1, 1],
  ];
  const total = 2.72;
  const pitch = 0.2;
  const gap = 0.028;
  const keys = rows.flatMap((row, r) => {
    const unit = total / row.reduce((a, b) => a + b, 0);
    let x = -total / 2;
    return row.map((size) => {
      const w = size * unit;
      const key = { x: x + w / 2, z: r * pitch, w: w - gap };
      x += w;
      return key;
    });
  });
  const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 0.05, pitch - gap, 3, 0.018), material, keys.length);
  const m = new THREE.Matrix4();
  keys.forEach((k, i) => mesh.setMatrixAt(i, m.makeScale(k.w, 1, 1).setPosition(k.x, 0, k.z)));
  return mesh;
}

/**
 * A laptop about three units wide with its screen facing +z.
 * update(seconds, light, open) types the code, dims the screen and moves the lid.
 */
export function createLaptop() {
  const metal = new THREE.MeshStandardMaterial({ color: "#3a3e43", roughness: 0.36, metalness: 0.75 });
  const black = new THREE.MeshStandardMaterial({ color: "#08090a", roughness: 0.4 });
  const keycap = new THREE.MeshStandardMaterial({ color: "#15171a", roughness: 0.55 });
  const pad = new THREE.MeshStandardMaterial({ color: "#2b2e32", roughness: 0.25, metalness: 0.6 });
  const backlight = new THREE.MeshBasicMaterial({ color: "#1fa9b8" });

  const object = new THREE.Group();
  const body = new THREE.Group();
  // Puts the middle of the open laptop at the origin.
  body.position.set(0, -0.85, 0.2);
  object.add(body);

  body.add(slab(WIDTH, DEPTH, 0.13, 0.14, metal));
  const well = new THREE.Mesh(new THREE.PlaneGeometry(2.76, 1.02), backlight);
  well.rotation.x = -Math.PI / 2;
  well.position.set(0, 0.068, -0.37);
  const keys = keyboard(keycap);
  keys.position.set(0, 0.085, -0.77);
  const trackpad = slab(1.1, 0.66, 0.02, 0.06, pad);
  trackpad.position.set(0, 0.062, 0.6);
  body.add(well, keys, trackpad);

  // The lid is built closed, then swings up around its back edge.
  const lid = new THREE.Group();
  lid.position.set(0, 0.085, -DEPTH / 2 + 0.03);
  body.add(lid);
  const shell = slab(WIDTH, DEPTH, 0.07, 0.14, metal);
  shell.position.set(0, 0.035, DEPTH / 2);
  const bezel = slab(WIDTH - 0.06, DEPTH - 0.06, 0.012, 0.12, black);
  bezel.position.set(0, -0.002, DEPTH / 2);

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const display = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.92), display);
  screen.rotation.x = Math.PI / 2;
  screen.position.set(0, -0.012, DEPTH / 2 + 0.01);
  const glow = new THREE.PointLight("#58d6e4", 0, 4);
  glow.position.set(0, -0.7, DEPTH / 2);
  lid.add(shell, bezel, screen, glow);

  let drawn = "";
  const update = (seconds, light, open) => {
    lid.rotation.x = -OPEN_ANGLE * open;
    display.color.setScalar(Math.min(1, light));
    backlight.color.set("#1fa9b8").multiplyScalar(0.55 * light);
    glow.intensity = 2.2 * light * open;

    // Type the file, hold it for a while, then start again. Zero means no motion.
    const typing = CODE_LENGTH / 16;
    const t = seconds % (typing + 14);
    const count = seconds ? Math.min(CODE_LENGTH, Math.floor(t * 16)) : CODE_LENGTH;
    const caret = count < CODE_LENGTH || Math.floor(seconds * 1.8) % 2 === 0;
    const state = `${count}${caret}`;
    if (state === drawn) return;
    drawn = state;
    drawEditor(ctx, count, caret);
    texture.needsUpdate = true;
  };

  return { object, update, dispose: () => texture.dispose() };
}
