import * as THREE from "three";
import { TEXTURES, dibuixa, clamp, hash, type Dibuix, type NomTextura } from "@/lib/maqueta/textures";

export { clamp, hash, suau } from "@/lib/maqueta/textures";
const { min, max, sin, cos, PI, hypot, pow } = Math;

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
/** Reparteix les textures entre uns quants fils perquè la pàgina no s'aturi mai */
const calcula = async (N: number): Promise<Record<NomTextura, Dibuix>> => {
  const fet = {} as Record<NomTextura, Dibuix>, cua = [...TEXTURES];
  const fil = () =>
    new Promise<void>((ok, ko) => {
      const w = new Worker(new URL("./textures.worker.ts", import.meta.url), { type: "module" });
      let nom: NomTextura | undefined;
      const seg = () => {
        nom = cua.shift();
        if (nom) return w.postMessage({ nom, N });
        w.terminate();
        ok();
      };
      w.onmessage = (e: MessageEvent<Dibuix>) => {
        fet[nom!] = e.data;
        seg();
      };
      w.onerror = (e) => {
        w.terminate();
        ko(e);
      };
      seg();
    });
  try {
    await Promise.all(Array.from({ length: clamp((navigator.hardwareConcurrency || 4) - 1, 1, 4) }, fil));
  } catch {
    // sense fils disponibles: una a una, deixant respirar la pàgina
    for (const nom of TEXTURES)
      if (!fet[nom]) {
        fet[nom] = dibuixa(nom, N);
        await new Promise((r) => setTimeout(r));
      }
  }
  return fet;
};
let memoria: { N: number; p: ReturnType<typeof calcula> } | null = null;
/** Es pot cridar abans d'hora: el resultat es guarda */
export const preparaTextures = (mobil: boolean) => {
  const N = mobil ? 256 : 512;
  if (memoria?.N !== N) memoria = { N, p: calcula(N) };
  return memoria.p;
};

export const creaMaterials = async (mobil: boolean) => {
  const d = await preparaTextures(mobil);
  const m = Object.fromEntries(
    TEXTURES.map((nom) => {
      const { n, metres, color, normal, rugositat } = d[nom];
      const x = new THREE.MeshStandardMaterial({ map: FT(color, n, true), normalMap: FT(normal, n, false), roughnessMap: FT(rugositat, n, false), roughness: 1, metalness: 0 });
      x.userData.metres = metres;
      return [nom, x];
    }),
  ) as Record<NomTextura, THREE.MeshStandardMaterial>;
  m.noguera.roughness = 0.85;
  m.zinc.metalness = 0.55;
  return m;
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
