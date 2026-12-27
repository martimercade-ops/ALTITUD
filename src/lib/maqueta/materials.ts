import * as THREE from "three";

/** Materials dibuixats amb codi: color, relleu i rugositat, sense fotos de tercers. */
const { floor, abs, min, max, sin, cos, PI, hypot, pow } = Math;
export const clamp = (v: number, a = 0, b = 1) => max(a, min(b, v));
export const suau = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const hash = (x: number, y: number) => {
  const s = sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - floor(s);
};
/** Soroll que es repeteix cada (px, py) perquè la textura encaixi amb ella mateixa */
const sorollP = (x: number, y: number, px: number, py: number, k = 0) => {
  const i = floor(x), j = floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const m = (a: number, p: number) => ((a % p) + p) % p;
  const a = hash(m(i, px) + k, m(j, py)), b = hash(m(i + 1, px) + k, m(j, py)), c = hash(m(i, px) + k, m(j + 1, py)), d = hash(m(i + 1, px) + k, m(j + 1, py));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbmP = (u: number, v: number, px: number, py: number, oct = 4, k = 0) => {
  let s = 0, a = 0.5, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * sorollP(u * px, v * py, px, py, k + i * 17);
    n += a;
    px *= 2;
    py *= 2;
    a *= 0.5;
  }
  return s / n;
};

type Mostra = [r: number, g: number, b: number, alt: number, rug: number];
const FT = (d: Uint8Array, n: number, srgb: boolean) => {
  const t = new THREE.DataTexture(d as unknown as BufferSource & Uint8Array<ArrayBuffer>, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 12;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
};
const fes = (n: number, metres: number, relleu: number, f: (u: number, v: number) => Mostra, o: THREE.MeshStandardMaterialParameters = {}) => {
  const c = new Uint8Array(n * n * 4), nm = new Uint8Array(n * n * 4), ru = new Uint8Array(n * n * 4), h = new Float32Array(n * n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const [r, g, b, a, q] = f(i / n, j / n), k = (j * n + i) * 4;
      c[k] = clamp(r, 0, 255);
      c[k + 1] = clamp(g, 0, 255);
      c[k + 2] = clamp(b, 0, 255);
      c[k + 3] = 255;
      h[j * n + i] = a;
      ru[k] = ru[k + 1] = ru[k + 2] = clamp(q * 255, 0, 255);
      ru[k + 3] = 255;
    }
  // alçades en metres → normals
  const p = metres / n;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const dx = (h[j * n + ((i + 1) % n)] - h[j * n + ((i + n - 1) % n)]) / (2 * p), dy = (h[((j + 1) % n) * n + i] - h[((j + n - 1) % n) * n + i]) / (2 * p);
      const x = -dx * relleu, y = -dy * relleu, l = hypot(x, y, 1), k = (j * n + i) * 4;
      nm[k] = (x / l) * 127 + 128;
      nm[k + 1] = (y / l) * 127 + 128;
      nm[k + 2] = (1 / l) * 127 + 128;
      nm[k + 3] = 255;
    }
  const m = new THREE.MeshStandardMaterial({ map: FT(c, n, true), normalMap: FT(nm, n, false), roughnessMap: FT(ru, n, false), roughness: 1, metalness: 0, ...o });
  m.userData.metres = metres;
  return m;
};

/** Taulons amb veta. `n` taulons per rajola; la veta corre al llarg de v (vertical) o de u */
const taulons = (N: number, metres: number, n: number, base: [number, number, number], vari: number, junta: number, vertical: boolean, llarg: number, o: THREE.MeshStandardMaterialParameters) =>
  fes(N, metres, 1, (uu, vv) => {
    const u = vertical ? uu : vv, v = vertical ? vv : uu;
    const i = floor(u * n), f = u * n - i;
    // juntes de testa desplaçades
    const des = hash(i, 5), tv = (v + des) * llarg, tram = floor(tv) % llarg, ft = tv - floor(tv);
    const id = i * 7 + tram * 3;
    const to = 1 + (hash(id, 2) - 0.5) * vari, calid = (hash(id, 3) - 0.5) * vari * 26;
    const veta = fbmP(u, v, n * 9, 3, 3, id % 11), fina = fbmP(u, v, n * 34, 7, 2, 3 + (id % 7));
    const ona = sin((f * 9 + fbmP(u, v, n, 2, 2, id % 5) * 9) * 2.2) * 0.5 + 0.5;
    let k = to * (0.8 + veta * 0.26 + fina * 0.12 - ona * 0.075);
    const vora = min(f, 1 - f) / n, testa = llarg > 1 ? min(ft, 1 - ft) / llarg : 1;
    const e = min(vora, testa) * metres, fosc = suau(junta * 1.7, junta * 0.4, e);
    k *= 1 - fosc * 0.72;
    return [base[0] * k + calid, base[1] * k + calid * 0.4, base[2] * k - calid * 0.2, -fosc * 0.004 + fina * 0.0007 + veta * 0.0006, 0.55 + fina * 0.22 + fosc * 0.3];
  }, o);

export const creaMaterials = (mobil: boolean) => {
  const N = mobil ? 256 : 512;
  const larix = taulons(N, 1.44, 12, [176, 134, 94], 0.42, 0.006, true, 1, {});
  const roure = taulons(N, 2.4, 13, [196, 164, 126], 0.34, 0.003, false, 2, {});
  const noguera = taulons(N, 1.6, 4, [118, 84, 58], 0.25, 0.001, false, 1, {});
  noguera.roughness = 0.85;

  // paredat de pedra local: filades irregulars
  const files: { y: number; h: number; p: number[] }[] = [];
  {
    let y = 0, f = 0;
    while (y < 1) {
      let h = 0.065 + hash(f, 1) * 0.075;
      if (1 - y - h < 0.06) h = 1 - y;
      const p: number[] = [0];
      let x = 0, i = 0;
      while (x < 1) {
        x += 0.09 + hash(f * 3.1, i) * 0.2;
        if (1 - x < 0.09) x = 1;
        p.push(min(x, 1));
        i++;
      }
      files.push({ y, h, p });
      y += h;
      f++;
    }
  }
  const pedra = fes(N, 2.2, 1, (u, v) => {
    const uw = u + (fbmP(u, v, 9, 9, 2, 4) - 0.5) * 0.022, vw = v + (fbmP(u, v, 8, 8, 2, 8) - 0.5) * 0.018;
    const fv = ((vw % 1) + 1) % 1;
    const fi = max(0, files.findIndex((q) => fv < q.y + q.h)), F = files[fi];
    const fu = (((uw + hash(fi, 9)) % 1) + 1) % 1;
    const c = max(1, F.p.findIndex((q) => fu < q));
    const e = min(fu - F.p[c - 1], F.p[c] - fu, fv - F.y, F.y + F.h - fv) * 2.2;
    const id = fi * 31 + c, j = suau(0.016, 0.004, e);
    const g = fbmP(u, v, 26, 26, 4, 1), gran = fbmP(u, v, 7, 7, 3, 5 + (id % 9));
    const to = 0.66 + hash(id, 1) * 0.42 + (g - 0.5) * 0.4 + (gran - 0.5) * 0.35, cal = (hash(id, 7) - 0.45) * 22;
    const R = 150 * to + cal, G = 143 * to + cal * 0.55, B = 132 * to;
    return [R * (1 - j) + 118 * j, G * (1 - j) + 112 * j, B * (1 - j) + 103 * j, (1 - j) * (0.02 + hash(id, 4) * 0.012 + gran * 0.012 + g * 0.006), 0.93];
  });

  const arrebossat = fes(N, 1.8, 1, (u, v) => {
    const g = fbmP(u, v, 70, 70, 3, 2), t = fbmP(u, v, 3, 3, 4, 6);
    const k = 0.955 + (t - 0.5) * 0.09 + (g - 0.5) * 0.07;
    return [226 * k, 219 * k, 207 * k, g * 0.0022, 0.94];
  });
  const formigo = fes(N, 2.6, 1, (u, v) => {
    const g = fbmP(u, v, 60, 60, 3, 2), t = fbmP(u, v, 4, 4, 5, 6), por = suau(0.76, 0.84, fbmP(u, v, 44, 44, 2, 12));
    const k = 0.93 + (t - 0.5) * 0.2 + (g - 0.5) * 0.09 - por * 0.2;
    return [186 * k, 182 * k, 174 * k, g * 0.0008 - por * 0.0025, 0.82 + g * 0.1];
  });
  const paviment = fes(N, 2.4, 1, (u, v) => {
    const f = floor(v * 4), x = (u * 2 + (f % 2) * 0.5) % 1, y = v * 4 - f, id = f * 5 + floor((u * 2 + (f % 2) * 0.5) % 2);
    const e = min(min(x, 1 - x) * 1.2, min(y, 1 - y) * 0.6), j = suau(0.007, 0.002, e);
    const g = fbmP(u, v, 50, 50, 4, 3), t = fbmP(u, v, 5, 5, 4, 9);
    const k = (0.9 + hash(id, 3) * 0.12 + (t - 0.5) * 0.2 + (g - 0.5) * 0.12) * (1 - j * 0.55);
    return [178 * k, 171 * k, 159 * k, -j * 0.005 + g * 0.0009, 0.8 + g * 0.12];
  });
  const asfalt = fes(N, 3, 1, (u, v) => {
    const g = fbmP(u, v, 120, 120, 2, 1), t = fbmP(u, v, 4, 4, 4, 5);
    const k = 0.75 + g * 0.5 + (t - 0.5) * 0.35;
    return [74 * k, 74 * k, 76 * k, g * 0.004, 0.9];
  });
  const zinc = fes(N / 2, 2, 1, (u, v) => {
    const t = fbmP(u, v, 4, 9, 4, 5), g = fbmP(u, v, 40, 6, 2, 1);
    const k = 0.88 + (t - 0.5) * 0.28 + (g - 0.5) * 0.08;
    return [92 * k, 94 * k, 97 * k, t * 0.003, 0.42 + t * 0.22];
  }, { metalness: 0.55 });
  const tela = (r: number, g: number, b: number) =>
    fes(128, 0.3, 1, (u, v) => {
      const w = (sin(u * PI * 2 * 24) * 0.5 + 0.5) * (sin(v * PI * 2 * 24) * 0.5 + 0.5), t = fbmP(u, v, 5, 5, 3, 1), k = 0.84 + w * 0.2 + (t - 0.5) * 0.18;
      return [r * k, g * k, b * k, w * 0.0009, 0.96];
    });
  const marbre = fes(N / 2, 1.8, 1, (u, v) => {
    const t = fbmP(u, v, 3, 3, 5, 5), ve = pow(1 - abs(fbmP(u, v, 3, 3, 5, 2) * 2 - 1), 14), k = 0.95 + (t - 0.5) * 0.12 - ve * 0.22;
    return [232 * k, 230 * k, 226 * k, 0, 0.24];
  });
  const rajola = fes(N / 2, 1.2, 1, (u, v) => {
    const x = (u * 2) % 1, y = (v * 2) % 1, e = min(x, 1 - x, y, 1 - y) * 0.6, j = suau(0.005, 0.0015, e), k = (0.95 + (fbmP(u, v, 6, 6, 4, 3) - 0.5) * 0.14) * (1 - j * 0.25);
    return [196 * k, 196 * k, 192 * k, -j * 0.002, 0.35 + j * 0.5];
  });
  return { larix, roure, noguera, pedra, arrebossat, formigo, paviment, asfalt, zinc, marbre, rajola, telaGris: tela(142, 142, 138), telaCrua: tela(222, 214, 200), telaBlava: tela(92, 108, 122), telaOcre: tela(176, 134, 78), catifa: tela(206, 196, 178) };
};

/* ---------- fullatge: targes amb transparència ---------- */
const llenc = (w: number, h: number, f: (c: CanvasRenderingContext2D) => void) => {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  f(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 6;
  return t;
};
const branca = () =>
  llenc(512, 256, (c) => {
    c.lineCap = "round";
    const agulles = (x0: number, y0: number, x1: number, y1: number, l: number, s: number) => {
      const len = hypot(x1 - x0, y1 - y0), n = len * 1.5, a = Math.atan2(y1 - y0, x1 - x0);
      for (let i = 0; i < n; i++) {
        const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, k = 0.62 + hash(i, s) * 0.6, q = i % 2 ? 1 : -1;
        const an = a + q * (0.6 + hash(s, i) * 0.55), L = l * (1 - t * 0.35) * (0.7 + hash(i, s + 2) * 0.5);
        c.strokeStyle = `rgb(${(58 * k) | 0},${(84 * k) | 0},${(56 * k) | 0})`;
        c.lineWidth = 1.7 + hash(i, 8) * 1.3;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + cos(an) * L, y + sin(an) * L + L * 0.16);
        c.stroke();
      }
    };
    c.strokeStyle = "#4a3a2b";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, 118);
    c.lineTo(470, 132);
    c.stroke();
    for (let i = 0; i < 17; i++) {
      const t = 0.05 + i / 18.5, x = t * 480, y = 118 + t * 14, q = i % 2 ? 1 : -1, L = 118 * (1 - t * 0.78) * (0.8 + hash(i, 3) * 0.35);
      const x1 = min(505, x + L * 0.85), y1 = clamp(y + q * L * 0.8 + L * 0.08, 8, 248);
      c.strokeStyle = "#4a3a2b";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x1, y1);
      c.stroke();
      agulles(x, y, x1, y1, 17, i + 20);
    }
    agulles(10, 118, 500, 132, 20, 4);
  });
const fulles = () =>
  llenc(512, 512, (c) => {
    for (let i = 0; i < 260; i++) {
      const a = hash(i, 1) * 6.283, r = pow(hash(i, 2), 0.6) * 205, x = 256 + cos(a) * r, y = 256 + sin(a) * r, s = 13 + hash(i, 3) * 15, k = 0.55 + (i / 260) * 0.5 + hash(i, 4) * 0.15;
      c.save();
      c.translate(x, y);
      c.rotate(hash(i, 5) * 6.283);
      c.fillStyle = `rgb(${(150 * k) | 0},${(160 * k) | 0},${(120 * k) | 0})`;
      c.beginPath();
      c.moveTo(-s, 0);
      c.quadraticCurveTo(0, -s * 0.8, s, 0);
      c.quadraticCurveTo(0, s * 0.8, -s, 0);
      c.fill();
      c.strokeStyle = "rgba(40,40,20,.35)";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-s, 0);
      c.lineTo(s, 0);
      c.stroke();
      c.restore();
    }
  });
const bri = () =>
  llenc(256, 256, (c) => {
    for (let i = 0; i < 70; i++) {
      const x = 20 + hash(i, 1) * 216, h = 90 + hash(i, 2) * 155, dx = (hash(i, 3) - 0.5) * 90, w = 3 + hash(i, 4) * 4, k = 0.6 + hash(i, 5) * 0.55;
      c.fillStyle = `rgb(${(128 * k) | 0},${(140 * k) | 0},${(82 * k) | 0})`;
      c.beginPath();
      c.moveTo(x - w, 256);
      c.quadraticCurveTo(x, 256 - h * 0.6, x + dx, 256 - h);
      c.quadraticCurveTo(x + w * 1.6, 256 - h * 0.5, x + w, 256);
      c.fill();
    }
  });

const matFulla = (map: THREE.Texture, tall: number) => new THREE.MeshStandardMaterial({ map, alphaTest: tall, side: THREE.DoubleSide, roughness: 0.92, metalness: 0, envMapIntensity: 0.55 });
export const creaFullatge = () => ({ branca: matFulla(branca(), 0.42), fulles: matFulla(fulles(), 0.45), bri: matFulla(bri(), 0.4) });

/** Afegeix un quad a unes llistes; la normal és la que li passem, per a una llum suau de capçada */
class Quads {
  p: number[] = [];
  n: number[] = [];
  u: number[] = [];
  quad(o: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, nor: (p: THREE.Vector3) => THREE.Vector3, caiguda = 0) {
    const seg = caiguda ? 2 : 1, q = new THREE.Vector3();
    for (let s = 0; s < seg; s++) {
      const t0 = s / seg, t1 = (s + 1) / seg;
      for (const [t, w] of [[t0, 0], [t1, 0], [t1, 1], [t0, 0], [t1, 1], [t0, 1]]) {
        q.copy(o).addScaledVector(a, t).addScaledVector(b, w - 0.5);
        q.y -= caiguda * t * t;
        const m = nor(q);
        this.p.push(q.x, q.y, q.z);
        this.n.push(m.x, m.y, m.z);
        this.u.push(t, w);
      }
    }
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2));
    return g;
  }
}
/** Avet: verticils de branques caigudes. Alçada ~1 unitat = tot l'arbre / 9 m */
export const avet = (nivells: number, perNivell: number, llavor: number, doble: boolean, punta = true) => {
  const Q = new Quads(), H = 9, nor = (p: THREE.Vector3) => new THREE.Vector3(p.x, 0.55 + (hypot(p.x, p.z) < 0.4 ? 0.5 : 0), p.z).normalize();
  for (let i = 0; i < nivells; i++) {
    const t = i / (nivells - 1), y = 0.75 + pow(t, 0.92) * (H - 1.15);
    const R = (1 - t) * 2.35 * (0.82 + hash(i, llavor) * 0.34) + 0.28;
    const n = max(3, Math.round(perNivell * (1 - t * 0.45)));
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 2 * PI + i * 2.4 + hash(i, j + llavor) * 0.7, L = R * (0.84 + hash(j, i + llavor) * 0.32);
      const d = new THREE.Vector3(cos(a), 0.18 + t * 0.5, sin(a)), b = new THREE.Vector3(-sin(a), 0, cos(a));
      const o = new THREE.Vector3(0, y, 0);
      Q.quad(o, d.clone().multiplyScalar(L), b.clone().multiplyScalar(L * 0.86).add(new THREE.Vector3(0, (hash(i, j) - 0.5) * L * 0.3, 0)), nor, L * 0.42);
      if (doble) Q.quad(o, d.clone().multiplyScalar(L * 0.92), new THREE.Vector3(b.x * 0.2, 0.62, b.z * 0.2).multiplyScalar(L * 0.6), nor, L * 0.46);
    }
  }
  for (let k = 0; punta && k < 2; k++) Q.quad(new THREE.Vector3(0, H - 1, 0), new THREE.Vector3(0, 0.95, 0), new THREE.Vector3(cos(k * 1.57) * 0.5, 0, sin(k * 1.57) * 0.5), nor);
  return Q.geo();
};
/** Capçada d'arbre de fulla: raïms de fulles repartits per diversos volums */
export const capcada = (n: number, llavor: number, forma: [number, number, number, number][], mida: number) => {
  const Q = new Quads(), cy = forma.reduce((s, f) => s + f[1], 0) / forma.length;
  const nor = (p: THREE.Vector3) => new THREE.Vector3(p.x, (p.y - cy) * 0.8 + 0.55, p.z).normalize();
  for (let i = 0; i < n; i++) {
    const [x, y, z, r] = forma[i % forma.length];
    const a = hash(i, llavor) * 2 * PI, c = hash(i, llavor + 1) * 2 - 1, s = Math.sqrt(1 - c * c), k = r * (0.62 + hash(i, llavor + 2) * 0.42);
    const o = new THREE.Vector3(x + cos(a) * s * k, y + c * k * 0.86, z + sin(a) * s * k), m = mida * (0.75 + hash(i, llavor + 3) * 0.6);
    const e = new THREE.Euler(hash(i, 21) * 6.28, hash(i, 22) * 6.28, hash(i, 23) * 6.28), A = new THREE.Vector3(m, 0, 0).applyEuler(e), B = new THREE.Vector3(0, m, 0).applyEuler(e);
    Q.quad(o.addScaledVector(A, -0.5), A, B, nor);
  }
  return Q.geo();
};
export const mata = () => {
  const Q = new Quads();
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * PI + 0.3;
    // el quad puja: u és l'eix vertical, així que girem la textura amb a = amplada
    const w = new THREE.Vector3(cos(a), 0, sin(a));
    const g = [[-0.5, 0, 0, 0], [0.5, 0, 1, 0], [0.5, 1, 1, 1], [-0.5, 0, 0, 0], [0.5, 1, 1, 1], [-0.5, 1, 0, 1]];
    for (const [x, y, u, v] of g) {
      Q.p.push(w.x * x, y, w.z * x);
      Q.n.push(0, 1, 0);
      Q.u.push(u, v);
    }
  }
  return Q.geo();
};

/** Llum interior vista a través del vidre: més forta a dalt i amb zones */
export const texInterior = () =>
  llenc(256, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#fff3dc");
    g.addColorStop(0.35, "#d9b98a");
    g.addColorStop(1, "#6b4a2c");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    for (const [x, y, r, o] of [[60, 40, 90, 0.75], [190, 60, 70, 0.6], [128, 150, 60, 0.25]]) {
      const q = c.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(255,244,214,${o})`);
      q.addColorStop(1, "rgba(255,230,180,0)");
      c.fillStyle = q;
      c.fillRect(0, 0, 256, 256);
    }
  });
/** Cortina: plecs verticals */
export const texCortina = () =>
  llenc(256, 64, (c) => {
    for (let x = 0; x < 256; x++) {
      const k = 0.78 + 0.2 * (sin(x * 0.29 + sin(x * 0.05) * 2) * 0.5 + 0.5);
      c.fillStyle = `rgb(${(250 * k) | 0},${(246 * k) | 0},${(238 * k) | 0})`;
      c.fillRect(x, 0, 1, 64);
    }
  });
