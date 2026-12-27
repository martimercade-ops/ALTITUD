/** Textures dibuixades amb codi: color, relleu i rugositat. Sense three.js, perquè es puguin calcular en un fil a part. */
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
/** Soroll que es repeteix cada (px, py). La graella es calcula un sol cop i es reaprofita */
const graelles = new Map<number, Float64Array>();
const graella = (px: number, py: number, k: number) => {
  const clau = (k * 4096 + px) * 4096 + py;
  let g = graelles.get(clau);
  if (!g) {
    g = new Float64Array(px * py);
    for (let j = 0; j < py; j++) for (let i = 0; i < px; i++) g[j * px + i] = hash(i + k, j);
    graelles.set(clau, g);
  }
  return g;
};
const sorollP = (x: number, y: number, px: number, py: number, k: number) => {
  const t = graella(px, py, k);
  const i = floor(x), j = floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const i0 = ((i % px) + px) % px, i1 = i0 + 1 === px ? 0 : i0 + 1, j0 = (((j % py) + py) % py) * px, j1 = j0 + px === px * py ? 0 : j0 + px;
  const a = t[j0 + i0], b = t[j0 + i1], c = t[j1 + i0], d = t[j1 + i1];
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
export interface Dibuix {
  n: number;
  metres: number;
  color: Uint8Array;
  normal: Uint8Array;
  rugositat: Uint8Array;
}
const fes = (n: number, metres: number, relleu: number, f: (u: number, v: number) => Mostra): Dibuix => {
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
  return { n, metres, color: c, normal: nm, rugositat: ru };
};

/** Taulons amb veta. `n` taulons per rajola; la veta corre al llarg de v (vertical) o de u */
const taulons = (N: number, metres: number, n: number, base: [number, number, number], vari: number, junta: number, vertical: boolean, llarg: number) =>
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
  });

/** Una recepta per textura: només es calcula la que es demana */
const receptes = (N: number) => {
  const larix = () => taulons(N, 1.44, 12, [176, 134, 94], 0.42, 0.006, true, 1);
  const roure = () => taulons(N, 2.4, 13, [196, 164, 126], 0.34, 0.003, false, 2);
  const noguera = () => taulons(N, 1.6, 4, [118, 84, 58], 0.25, 0.001, false, 1);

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
  const pedra = () => fes(N, 2.2, 1, (u, v) => {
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

  const arrebossat = () => fes(N, 1.8, 1, (u, v) => {
    const g = fbmP(u, v, 70, 70, 3, 2), t = fbmP(u, v, 3, 3, 4, 6);
    const k = 0.955 + (t - 0.5) * 0.09 + (g - 0.5) * 0.07;
    return [226 * k, 219 * k, 207 * k, g * 0.0022, 0.94];
  });
  const formigo = () => fes(N, 2.6, 1, (u, v) => {
    const g = fbmP(u, v, 60, 60, 3, 2), t = fbmP(u, v, 4, 4, 5, 6), por = suau(0.76, 0.84, fbmP(u, v, 44, 44, 2, 12));
    const k = 0.93 + (t - 0.5) * 0.2 + (g - 0.5) * 0.09 - por * 0.2;
    return [186 * k, 182 * k, 174 * k, g * 0.0008 - por * 0.0025, 0.82 + g * 0.1];
  });
  const paviment = () => fes(N, 2.4, 1, (u, v) => {
    const f = floor(v * 4), x = (u * 2 + (f % 2) * 0.5) % 1, y = v * 4 - f, id = f * 5 + floor((u * 2 + (f % 2) * 0.5) % 2);
    const e = min(min(x, 1 - x) * 1.2, min(y, 1 - y) * 0.6), j = suau(0.007, 0.002, e);
    const g = fbmP(u, v, 50, 50, 4, 3), t = fbmP(u, v, 5, 5, 4, 9);
    const k = (0.9 + hash(id, 3) * 0.12 + (t - 0.5) * 0.2 + (g - 0.5) * 0.12) * (1 - j * 0.55);
    return [178 * k, 171 * k, 159 * k, -j * 0.005 + g * 0.0009, 0.8 + g * 0.12];
  });
  const asfalt = () => fes(N, 3, 1, (u, v) => {
    const g = fbmP(u, v, 120, 120, 2, 1), t = fbmP(u, v, 4, 4, 4, 5);
    const k = 0.75 + g * 0.5 + (t - 0.5) * 0.35;
    return [74 * k, 74 * k, 76 * k, g * 0.004, 0.9];
  });
  const zinc = () => fes(N / 2, 2, 1, (u, v) => {
    const t = fbmP(u, v, 4, 9, 4, 5), g = fbmP(u, v, 40, 6, 2, 1);
    const k = 0.88 + (t - 0.5) * 0.28 + (g - 0.5) * 0.08;
    return [92 * k, 94 * k, 97 * k, t * 0.003, 0.42 + t * 0.22];
  });
  const tela = (r: number, g: number, b: number) =>
    fes(128, 0.3, 1, (u, v) => {
      const w = (sin(u * PI * 2 * 24) * 0.5 + 0.5) * (sin(v * PI * 2 * 24) * 0.5 + 0.5), t = fbmP(u, v, 5, 5, 3, 1), k = 0.84 + w * 0.2 + (t - 0.5) * 0.18;
      return [r * k, g * k, b * k, w * 0.0009, 0.96];
    });
  const marbre = () => fes(N / 2, 1.8, 1, (u, v) => {
    const t = fbmP(u, v, 3, 3, 5, 5), ve = pow(1 - abs(fbmP(u, v, 3, 3, 5, 2) * 2 - 1), 14), k = 0.95 + (t - 0.5) * 0.12 - ve * 0.22;
    return [232 * k, 230 * k, 226 * k, 0, 0.24];
  });
  const rajola = () => fes(N / 2, 1.2, 1, (u, v) => {
    const x = (u * 2) % 1, y = (v * 2) % 1, e = min(x, 1 - x, y, 1 - y) * 0.6, j = suau(0.005, 0.0015, e), k = (0.95 + (fbmP(u, v, 6, 6, 4, 3) - 0.5) * 0.14) * (1 - j * 0.25);
    return [196 * k, 196 * k, 192 * k, -j * 0.002, 0.35 + j * 0.5];
  });
  return {
    larix, roure, noguera, pedra, arrebossat, formigo, paviment, asfalt, zinc, marbre, rajola,
    telaGris: () => tela(142, 142, 138),
    telaCrua: () => tela(222, 214, 200),
    telaBlava: () => tela(92, 108, 122),
    telaOcre: () => tela(176, 134, 78),
    catifa: () => tela(206, 196, 178),
  };
};
export type NomTextura = keyof ReturnType<typeof receptes>;
/** De la més lenta a la més ràpida, per repartir-les bé entre fils */
export const TEXTURES: NomTextura[] = ["pedra", "larix", "roure", "noguera", "formigo", "paviment", "arrebossat", "asfalt", "marbre", "zinc", "rajola", "telaGris", "telaCrua", "telaBlava", "telaOcre", "catifa"];
export const dibuixa = (nom: NomTextura, N: number) => receptes(N)[nom]();
