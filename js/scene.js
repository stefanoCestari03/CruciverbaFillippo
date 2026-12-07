// Scena 3D dell'hero: tessere del cruciverba che si compongono in "FILIPPO"
// e lettere delle risposte che fluttuano nello spazio.
import * as THREE from "three";
import { WORDS } from "./data.js";

const canvas = document.getElementById("scene");
const hero = document.getElementById("hero");
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0d0b1e, 18, 48);
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const key = new THREE.DirectionalLight(0xfff1d6, 2.2); key.position.set(4, 6, 10); scene.add(key);
const rim = new THREE.PointLight(0xe63946, 40, 30); rim.position.set(-8, -3, 4); scene.add(rim);
const rim2 = new THREE.PointLight(0x2ec4b6, 30, 30); rim2.position.set(8, 4, 2); scene.add(rim2);

/* ---------- texture delle lettere (cache) ---------- */
const texCache = new Map();
function letterTex(ch, accent) {
  const id = ch + accent;
  if (texCache.has(id)) return texCache.get(id);
  const s = 256, c = document.createElement("canvas"); c.width = c.height = s;
  const g = c.getContext("2d");
  g.fillStyle = accent ? "#f4c95d" : "#fdf6e3"; g.fillRect(0, 0, s, s);
  g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 10; g.strokeRect(5, 5, s - 10, s - 10);
  g.fillStyle = "#1a1633"; g.font = "800 170px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(ch, s / 2, s / 2 + 12);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(id, t); return t;
}
const geo = new THREE.BoxGeometry(1, 1, 0.22);
const sideMat = new THREE.MeshStandardMaterial({ color: 0xe9dfc4, roughness: 0.6 });
function tile(ch, accent = false) {
  const face = new THREE.MeshStandardMaterial({ map: letterTex(ch, accent), roughness: 0.45, metalness: 0.05 });
  // ordine facce Box: +x,-x,+y,-y,+z,-z
  return new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, face, face]);
}

/* ---------- titolo FILIPPO ---------- */
const NAME = "FILIPPO";
const title = new THREE.Group(); scene.add(title);
const titleTiles = [...NAME].map((ch, i) => {
  const m = tile(ch, true);
  m.userData.home = new THREE.Vector3((i - (NAME.length - 1) / 2) * 1.12, 0, 0);
  m.userData.from = new THREE.Vector3((Math.random() - .5) * 30, (Math.random() - .5) * 20, -10 - Math.random() * 15);
  m.userData.spin = new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6);
  m.userData.delay = i * 0.09;
  title.add(m); return m;
});
// tocco da laurea: un tocco (cappello) stilizzato sopra la prima "I"
const cap = new THREE.Group();
const board = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 1.25), new THREE.MeshStandardMaterial({ color: 0x1b1640, roughness: .4 }));
const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.35, 24), new THREE.MeshStandardMaterial({ color: 0x1b1640, roughness: .5 }));
crown.position.y = -0.2;
const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: .6, roughness: .3 }));
tassel.position.set(0.55, -0.25, 0.55);
cap.add(board, crown, tassel); cap.rotation.set(0.25, 0.6, -0.15);
title.add(cap);

/* ---------- lettere fluttuanti dalle risposte ---------- */
const letters = WORDS.map(w => w.w).join("");
const floaters = new THREE.Group(); scene.add(floaters);
const COUNT = innerWidth < 700 ? 46 : 80;
for (let i = 0; i < COUNT; i++) {
  const m = tile(letters[(i * 7) % letters.length], Math.random() < .12);
  const s = 0.5 + Math.random() * 0.7;
  m.scale.setScalar(s);
  m.position.set((Math.random() - .5) * 34, (Math.random() - .5) * 26, -4 - Math.random() * 26);
  m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
  m.userData.v = new THREE.Vector3((Math.random() - .5) * .3, .15 + Math.random() * .35, 0);
  m.userData.r = new THREE.Vector3((Math.random() - .5) * .6, (Math.random() - .5) * .6, 0);
  floaters.add(m);
}

/* ---------- sfondo: stelline ---------- */
const starGeo = new THREE.BufferGeometry(); const N = 500; const pos = new Float32Array(N * 3);
for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 80; pos[i * 3 + 1] = (Math.random() - .5) * 60; pos[i * 3 + 2] = -10 - Math.random() * 40; }
starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: .08, transparent: true, opacity: .7 })));

/* ---------- layout responsive ---------- */
let visH = 10, visW = 10;
function resize() {
  const w = hero.clientWidth, h = hero.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // distanza tale che la parola FILIPPO (+margine) entri in larghezza
  const needW = 9.2, tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const dist = Math.max(needW / (2 * tan * camera.aspect), 11);
  camera.position.set(0, 0, dist);
  camera.updateProjectionMatrix();
  visH = 2 * dist * tan; visW = visH * camera.aspect;
  title.position.y = visH * (camera.aspect < 1 ? 0.2 : 0.16);
  cap.position.set(titleTiles[1].userData.home.x, 0.85, 0.3);
}
addEventListener("resize", resize); resize();

/* ---------- interazione ---------- */
const pointer = new THREE.Vector2(), target = new THREE.Vector2();
function onMove(x, y) { target.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1); }
addEventListener("pointermove", e => onMove(e.clientX, e.clientY), { passive: true });
addEventListener("touchmove", e => e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
addEventListener("deviceorientation", e => {
  if (e.gamma == null) return;
  target.set(THREE.MathUtils.clamp(e.gamma / 30, -1, 1), THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1));
}, { passive: true });

// tap su una tessera del titolo: giravolta
const ray = new THREE.Raycaster();
canvas.parentElement.addEventListener("click", e => {
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  const hit = ray.intersectObjects(titleTiles)[0];
  if (hit) hit.object.userData.flip = (hit.object.userData.flip || 0) + Math.PI * 2;
});

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(hero);

/* ---------- animazione ---------- */
const clock = new THREE.Clock(); let started = false;
const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
function loop() {
  if (!visible || started === "running") return;
  started = "running";
  const step = () => {
    if (!visible) { started = true; return; }
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    const scroll = Math.min(scrollY / hero.clientHeight, 1);
    pointer.lerp(target, .05);

    titleTiles.forEach((m, i) => {
      const u = m.userData, k = reduce ? 1 : ease((t - .2 - u.delay) / 1.6);
      m.position.lerpVectors(u.from, u.home, k);
      m.position.y += Math.sin(t * 1.6 + i * .7) * .08 * k;
      // esplosione allo scroll
      m.position.x += (u.home.x) * scroll * 1.8;
      m.position.y += (i % 2 ? 1 : -1) * scroll * 3;
      m.position.z += scroll * (4 + i);
      u.flipNow = THREE.MathUtils.lerp(u.flipNow || 0, u.flip || 0, .08);
      m.rotation.set(
        u.spin.x * (1 - k) + Math.sin(t + i) * .06 + scroll * i * .3,
        u.spin.y * (1 - k) + pointer.x * .35 + u.flipNow,
        u.spin.z * (1 - k) + scroll * (i - 3) * .2
      );
    });
    const ck = reduce ? 1 : ease((t - 1.4) / 1);
    cap.scale.setScalar(Math.max(ck, 0.001));
    cap.position.y = 0.85 + (1 - ck) * 4 + Math.sin(t * 2) * .05 + scroll * 4;
    cap.rotation.y = 0.6 + t * .4;

    floaters.children.forEach(m => {
      const u = m.userData;
      if (!reduce) {
        m.position.addScaledVector(u.v, dt);
        m.rotation.x += u.r.x * dt; m.rotation.y += u.r.y * dt;
      }
      if (m.position.y > 15) m.position.y = -15;
      if (m.position.x > 18) m.position.x = -18; else if (m.position.x < -18) m.position.x = 18;
    });
    floaters.rotation.y = pointer.x * .12;
    floaters.rotation.x = -pointer.y * .08;
    floaters.position.z = scroll * 8;

    title.rotation.x = -pointer.y * .18;
    camera.position.x = pointer.x * .6;
    camera.lookAt(0, title.position.y * .35, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(step);
  };
  step();
}
loop();
