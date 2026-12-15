"use client";
import * as THREE from "three";

/** Seeded random, so every rack looks the same on every load. */
export function rng(seed: number) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const canvas = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

/** Rack front seen through a glass door: 1U servers with dense blue LED columns (from the reference photo). */
export function rackTextures(seed: number) {
  const W = 256, H = 896, r = rng(seed);
  const base = canvas(W, H), glow = canvas(W, H);
  const b = base.getContext("2d")!, g = glow.getContext("2d")!;
  b.fillStyle = "#05070c"; b.fillRect(0, 0, W, H);
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  // vertical light strips inside the cabinet
  for (const x of [14, W - 22]) {
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#1b3cff"); grd.addColorStop(0.5, "#3a6bff"); grd.addColorStop(1, "#1530c8");
    g.fillStyle = grd; g.fillRect(x, 20, 8, H - 40);
    b.fillStyle = "#1b2a66"; b.fillRect(x, 20, 8, H - 40);
  }
  let y = 26;
  while (y < H - 40) {
    const u = r() < 0.15 ? 2 : 1, h = u * 30 - 4;
    b.fillStyle = r() < 0.5 ? "#10141d" : "#0c1018"; b.fillRect(32, y, W - 64, h);
    b.fillStyle = "#1a2030"; b.fillRect(32, y, W - 64, 2);
    // vents
    b.fillStyle = "#070a10"; for (let x = 40; x < 120; x += 6) b.fillRect(x, y + 6, 3, h - 12);
    // LEDs
    const n = 6 + Math.floor(r() * 10);
    for (let i = 0; i < n; i++) {
      const x = 128 + Math.floor(r() * 90), yy = y + 5 + Math.floor(r() * (h - 10));
      const c = r() < 0.75 ? "#4d8dff" : r() < 0.6 ? "#bfe0ff" : "#2fd3ff";
      g.fillStyle = c; g.fillRect(x, yy, 4, 3); b.fillStyle = c; b.fillRect(x, yy, 4, 3);
    }
    if (r() < 0.6) { g.fillStyle = "#2f6bff"; g.fillRect(40, y + h - 5, W - 80, 2); }
    y += u * 30;
  }
  const mk = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  return { map: mk(base), emissive: mk(glow) };
}

/** Drop ceiling: square tiles with fine joints. */
export function ceilingTexture(light = false) {
  const c = canvas(256, 256), x = c.getContext("2d")!;
  x.fillStyle = light ? "#f1f4f9" : "#1a2233"; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = light ? "#c9d2df" : "#2a3550"; x.lineWidth = 6; x.strokeRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Raised floor: glossy tiles, every fourth one perforated (cold-air tiles). */
export function floorTexture(light = false) {
  const c = canvas(512, 512), x = c.getContext("2d")!;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    x.fillStyle = light ? ((i + j) % 2 ? "#dfe5ee" : "#e7ecf3") : (i + j) % 2 ? "#1c2740" : "#202c47"; x.fillRect(i * 128, j * 128, 128, 128);
    if (i === 1 && j === 2) { x.fillStyle = light ? "#a9b5c7" : "#0e1526"; for (let a = 10; a < 118; a += 9) for (let b = 10; b < 118; b += 9) x.fillRect(i * 128 + a, j * 128 + b, 4, 4); }
  }
  x.strokeStyle = light ? "#b9c4d4" : "#0b1120"; x.lineWidth = 3;
  for (let k = 0; k <= 512; k += 128) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 512); x.stroke(); x.beginPath(); x.moveTo(0, k); x.lineTo(512, k); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Moving dashes for coolant pipes (along the pipe = texture v). */
export function flowTexture() {
  const c = canvas(8, 128), x = c.getContext("2d")!;
  x.fillStyle = "#04202c"; x.fillRect(0, 0, 8, 128);
  x.fillStyle = "#2fd3ff"; x.fillRect(0, 0, 8, 44); x.fillStyle = "#b8f4ff"; x.fillRect(0, 36, 8, 8);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/** Heat plume: soft orange column that fades to the top and sides (colour + alpha). */
export function plumeTexture() {
  const c = document.createElement("canvas"); c.width = 64; c.height = 128;
  const g = c.getContext("2d")!;
  const img = g.createImageData(64, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) {
    const u = x / 63, v = 1 - y / 127;                    // v = 0 at the bottom
    const side = Math.sin(Math.PI * u) ** 1.6;
    const a = Math.pow(1 - v, 1.5) * side;
    const i = (y * 64 + x) * 4;
    img.data[i] = 255; img.data[i + 1] = Math.round(110 + 90 * v); img.data[i + 2] = Math.round(40 + 40 * v); img.data[i + 3] = Math.round(a * 255);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Shimmer: soft wavy bands that scroll upwards (used as alphaMap, green channel). */
export function shimmerTexture() {
  const c = document.createElement("canvas"); c.width = 64; c.height = 128;
  const g = c.getContext("2d")!;
  const img = g.createImageData(64, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) {
    const n = 0.5 + 0.25 * Math.sin((y / 128) * Math.PI * 6 + (x / 64) * 5) + 0.25 * Math.sin((y / 128) * Math.PI * 4 - (x / 64) * 9);
    const v = Math.round(255 * (0.35 + 0.65 * n));
    const i = (y * 64 + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
