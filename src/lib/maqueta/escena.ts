import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { avet, capcada, clamp, creaFullatge, creaMaterials, hash, mata, suau, texCortina, texInterior } from "@/lib/maqueta/materials";
import { ALT, COLOR_ESTAT, DESPL, FONS, PISOS, type Pis } from "@/lib/maqueta/dades";

export type Vista = "edifici" | "plantes" | "estat" | "pis";

export interface Opcions {
  mobil: boolean;
  quiet: boolean;
  hora: number;
  /** Text de les etiquetes de les estances, ja traduït */
  nomEstanca: (nom: string) => string;
  alTriar: (id: string | null) => void;
  alPassar?: (id: string | null) => void;
}

export interface Escena {
  hora: (h: number) => void;
  hivern: (v: boolean) => void;
  vista: (v: Vista, pis?: string | null) => void;
  zoom: (d: number) => void;
  filtra: (ids: Set<string> | null) => void;
  visible: (v: boolean) => void;
  mida: () => void;
  destrueix: () => void;
}

const BASE_Y = 0.6;
const { sin, cos, abs, max, min, PI, hypot, floor, exp } = Math;

/* ---------- soroll ---------- */
const soroll = (x: number, y: number) => {
  const i = floor(x), j = floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const crestes = (x: number, y: number) => {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < 5; i++) {
    const n = 1 - abs(soroll(x * f, y * f) * 2 - 1);
    s += n * n * a;
    a *= 0.5;
    f *= 2.03;
  }
  return s;
};

/** Eix del riu */
const riuX = (z: number) => z; // només per claredat: el riu corre en X
const riuZ = (x: number) => 47 + sin(x * 0.028) * 5 + sin(x * 0.07 + 1) * 1.6;

export const altura = (x: number, z: number) => {
  // Terrassa plana on hi ha l'edifici i el carrer
  const dist = hypot(max(0, abs(x) - 34), max(0, abs(z - 6) - 24));
  let h = 0;
  const nord = suau(-34, -210, z);
  const costats = suau(90, 300, abs(x)) * 0.8;
  const sud = suau(84, 240, z);
  const k = max(nord, costats, sud * 0.85);
  h += k * (8 + crestes(x * 0.0082 + 3.1, z * 0.0082 + 7.7) * 84);
  h += suau(0, 26, dist) * (soroll(x * 0.05, z * 0.05) - 0.35) * 5;
  h -= (1 - suau(3.2, 9.5, abs(z - riuZ(x)))) * 2.6;
  return h;
};

/* ---------- textures dibuixades ---------- */
const llenc = (w: number, h: number, pinta: (c: CanvasRenderingContext2D) => void, rep: [number, number] = [1, 1]) => {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  pinta(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...rep);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const texHalo = () =>
  llenc(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,236,200,1)");
    g.addColorStop(0.06, "rgba(255,214,150,.5)");
    g.addColorStop(0.2, "rgba(255,196,112,.14)");
    g.addColorStop(0.5, "rgba(255,186,100,.035)");
    g.addColorStop(1, "rgba(255,180,90,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
const texEtiqueta = (nom: string, m2: string) => {
  const t = llenc(512, 192, (c) => {
    c.font = "600 54px Inter, Helvetica, Arial, sans-serif";
    const w = min(500, max(c.measureText(nom).width + 72, 220));
    c.fillStyle = "rgba(11,20,36,.9)";
    c.beginPath();
    c.roundRect(256 - w / 2, 14, w, 164, 40);
    c.fill();
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.fillText(nom, 256, 86, 470);
    c.font = "500 44px Inter, Helvetica, Arial, sans-serif";
    c.fillStyle = "#b6f13a";
    c.fillText(m2, 256, 146);
  });
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  return t;
};

/* ---------- constructor de geometries agrupades per material ---------- */
class Lot {
  private m = new Map<THREE.Material, THREE.BufferGeometry[]>();
  geo(mat: THREE.Material, g: THREE.BufferGeometry) {
    const n = g.index ? g.toNonIndexed() : g;
    const l = this.m.get(mat);
    if (l) l.push(n);
    else this.m.set(mat, [n]);
    return this;
  }
  /** Caixa amb la textura a escala real: cada material sap quants metres fa la seva rajola */
  caixa(mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, _u = 2, ry = 0) {
    const u = (mat.userData.metres as number | undefined) ?? 2;
    const g = new THREE.BoxGeometry(w, h, d);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    const cares = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++)
      for (let v = 0; v < 4; v++) uv.setXY(f * 4 + v, (uv.getX(f * 4 + v) * cares[f][0]) / u, (uv.getY(f * 4 + v) * cares[f][1]) / u);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    return this.geo(mat, g);
  }
  cil(mat: THREE.Material, r: number, h: number, x: number, y: number, z: number, r2 = r, s = 14) {
    const g = new THREE.CylinderGeometry(r2, r, h, s);
    g.translate(x, y, z);
    return this.geo(mat, g);
  }
  a(grup: THREE.Object3D, ombra = true) {
    for (const [mat, l] of this.m) {
      const me = new THREE.Mesh(mergeGeometries(l), mat);
      const tr = (mat as THREE.MeshStandardMaterial).transparent;
      me.castShadow = ombra && !tr;
      me.userData.senseAO = tr || !!mat.userData.fullatge;
      me.receiveShadow = true;
      grup.add(me);
      l.forEach((g) => g.dispose());
    }
  }
}

/** Deixa que el navegador pinti i respongui entre un pas i el següent */
const respira = () => new Promise<void>((ok) => setTimeout(ok));

/** Qualitats, de més a menys: la maqueta tria la que l'aparell mou bé */
const NIVELLS = [
  { ratio: 1.6, ao: true, ombra: 4096 },
  { ratio: 1.25, ao: true, ombra: 2048 },
  { ratio: 1.1, ao: false, ombra: 2048 },
  { ratio: 0.85, ao: false, ombra: 1024 },
  { ratio: 0.6, ao: false, ombra: 1024 },
];
const NIVELLS_MOBIL = [
  { ratio: 1.6, ao: false, ombra: 2048 },
  { ratio: 1.2, ao: false, ombra: 1024 },
  { ratio: 0.9, ao: false, ombra: 1024 },
  { ratio: 0.65, ao: false, ombra: 1024 },
];

export const creaEscena = async (contenidor: HTMLElement, op: Opcions): Promise<Escena> => {
  const { mobil } = op;
  const M = await creaMaterials(mobil);
  await respira();
  const renderer = new THREE.WebGLRenderer({ antialias: mobil, powerPreference: "high-performance" });
  const dpr = window.devicePixelRatio || 1;
  const nivells = mobil ? NIVELLS_MOBIL : NIVELLS;
  let nivell = 0, ratio = min(dpr, nivells[0].ratio);
  renderer.setPixelRatio(ratio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping;
  const tela = renderer.domElement;
  tela.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline:none;filter:contrast(1.13) saturate(1.22)";
  contenidor.appendChild(tela);

  const escena = new THREE.Scene();
  escena.fog = new THREE.Fog(0xbfd4ea, 130, 620);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 900);

  /* ---------- neu: qualsevol cara que miri amunt es pot tornar blanca ---------- */
  const uNeu = { value: 0 };
  const ambNeu = <M extends THREE.MeshStandardMaterial>(mat: M, llindar = 0.55, fullatge = false): M => {
    mat.userData.fullatge = fullatge;
    mat.onBeforeCompile = (s) => {
      s.uniforms.uNeu = uNeu;
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vAmunt;\nvarying vec3 vPosM;")
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec3 nM = objectNormal; vec4 pM = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            nM = mat3(instanceMatrix) * nM; pM = instanceMatrix * pM;
          #endif
          vAmunt = normalize(mat3(modelMatrix) * nM); vPosM = (modelMatrix * pM).xyz;`,
        );
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uNeu;\nvarying vec3 vAmunt;\nvarying vec3 vPosM;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float grN = sin(vPosM.x*1.7)*sin(vPosM.z*1.9)*.06;
          float neu = smoothstep(${llindar.toFixed(2)}, ${(llindar + 0.25).toFixed(2)}, normalize(vAmunt).y + grN) * uNeu;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.92), neu);`,
        );
      if (fullatge) s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal = normalize(vNormal);");
    };
    mat.customProgramCacheKey = () => `neu${llindar}${fullatge}`;
    return mat;
  };
  const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });

  const V = creaFullatge();
  const tint = <T extends THREE.MeshStandardMaterial>(m: T, c: number) => {
    const n = m.clone() as T;
    n.color.set(c);
    return n;
  };
  const mat = {
    pedra: ambNeu(M.pedra),
    blanc: ambNeu(M.arrebossat),
    fusta: ambNeu(M.larix),
    llosa: ambNeu(M.formigo),
    zinc: ambNeu(M.zinc, 0.35),
    fosc: std(0x26282b, { roughness: 0.45, metalness: 0.6 }),
    barana: std(0x7d8a90, { transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0.9, depthWrite: false, side: THREE.DoubleSide }),
    asfalt: M.asfalt,
    vorera: ambNeu(tint(M.formigo, 0xd6d3cc), 0.75),
    ratlla: std(0xc9c9c3, { roughness: 0.9 }),
    paviment: ambNeu(M.paviment, 0.75),
    planta: ambNeu(tint(V.fulles, 0x8fa56c), 0.5, true),
    terra: M.roure,
    rajola: M.rajola,
    enva: tint(M.arrebossat, 0xfffdf8),
    sofa: M.telaGris,
    coixi: M.telaOcre,
    roba: M.telaCrua,
    manta: M.telaBlava,
    noguera: M.noguera,
    catifa: M.catifa,
    marbre: M.marbre,
    negre: std(0x1a1b1d, { roughness: 0.32 }),
    cortina: std(0xffffff, { map: texCortina(), roughness: 1, transparent: true, opacity: 0.8, side: THREE.DoubleSide }),
  };
  // a la nit, els interiors tenen llum pròpia càlida
  const deDins = [mat.terra, mat.rajola, mat.enva, mat.sofa, mat.coixi, mat.roba, mat.manta, mat.noguera, mat.catifa, mat.marbre, mat.cortina];
  for (const m of deDins) {
    m.emissive.set(0xffb370);
    m.emissiveMap = m.map;
    m.emissiveIntensity = 0;
  }

  /* ---------- cel ---------- */
  const uCel = {
    dalt: { value: new THREE.Color() }, baix: { value: new THREE.Color() }, sol: { value: new THREE.Vector3(0, 1, 0) },
    brillo: { value: new THREE.Color() }, nit: { value: 0 }, t: { value: 0 },
  };
  const matCel = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: uCel,
    vertexShader: "varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec3 v; uniform vec3 dalt,baix,sol,brillo; uniform float nit,t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
      void main(){ vec3 d=normalize(v); float y=max(d.y,0.);
        vec3 c=mix(baix,dalt,pow(y,.55)); float s=max(dot(d,normalize(sol)),0.);
        c+=brillo*(pow(s,6.)*.22+pow(s,60.)*.5+pow(s,900.)*5.);
        vec2 q=d.xz/(y+.16)*1.3+vec2(t*.006,0.); float nu=smoothstep(.5,.86,fb(q))*smoothstep(.03,.22,y);
        c=mix(c,mix(vec3(1.),brillo,.35)*(1.-nit*.93),nu*.62*(1.-nit*.6));
        vec2 g=floor(d.xz/(y+.35)*190.); float e=step(.9965,h(g))*smoothstep(.06,.3,y)*nit; c+=vec3(.8,.88,1.)*e*(.4+.6*h(g+3.))*(1.-nu);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const cel = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 20), matCel);
  cel.frustumCulled = false;
  escena.add(cel);

  /* reflexos: el paisatge de debò (cel, muntanyes i arbres) vist des de la façana */
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT: THREE.WebGLRenderTarget | null = null;
  const amagats: THREE.Object3D[] = [];
  /** `nomes`: què hi surt. Al mòbil, cel i muntanyes; a l'ordinador, també els arbres i el poble */
  const refesEnv = (nomes?: THREE.Object3D[]) => {
    const fora = (nomes ? escena.children.filter((o) => !nomes.includes(o)) : amagats).filter((o) => o.visible && !(o as THREE.Light).isLight);
    fora.forEach((o) => (o.visible = false));
    const nou = pmrem.fromScene(escena, 0, 1, 700, { position: new THREE.Vector3(0, 9, 16) });
    fora.forEach((o) => (o.visible = true));
    escena.environment = nou.texture;
    envRT?.dispose();
    envRT = nou;
  };

  /* ---------- llums ---------- */
  const sol = new THREE.DirectionalLight(0xffffff, 3);
  sol.castShadow = true;
  sol.shadow.mapSize.set(nivells[0].ombra, nivells[0].ombra);
  Object.assign(sol.shadow.camera, { left: -46, right: 46, top: 46, bottom: -40, near: 10, far: 260 });
  sol.shadow.bias = -0.0003;
  sol.shadow.normalBias = 0.05;
  sol.shadow.radius = 3;
  escena.add(sol, sol.target);
  const amb = new THREE.HemisphereLight(0xdfeaff, 0x67754f, 0.6);
  escena.add(amb);

  await respira();

  /* ---------- terreny ---------- */
  const N = mobil ? 190 : 280;
  const gt = new THREE.PlaneGeometry(760, 760, N, N).rotateX(-PI / 2);
  // més resolució a prop de l'edifici
  const pt = gt.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pt.count; i++) {
    const sx = pt.getX(i) / 380, sz = pt.getZ(i) / 380;
    const x = Math.sign(sx) * Math.pow(abs(sx), 1.55) * 380, z = Math.sign(sz) * Math.pow(abs(sz), 1.55) * 380;
    pt.setXYZ(i, x, altura(x, z) - 0.05, z);
  }
  gt.computeVertexNormals();
  const mTerreny = ambNeu(std(0xffffff, { roughness: 1, envMapIntensity: 0.7 }), 0.3);
  const abans = mTerreny.onBeforeCompile;
  mTerreny.onBeforeCompile = (s, rr) => {
    abans.call(mTerreny, s, rr);
    s.fragmentShader = s.fragmentShader
      .replace(
        "uniform float uNeu;",
        `uniform float uNeu; float vAlt;
        float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
        float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
        float ff(vec2 p){ return nn(p)*.5+nn(p*2.13+7.1)*.27+nn(p*4.41+3.7)*.15+nn(p*9.2+1.3)*.08; }`,
      )
      .replace(
        "float grN =",
        `vec2 q = vPosM.xz; float yy = vPosM.y, pe = 1. - normalize(vAmunt).y;
        float n1 = ff(q*.028), n2 = ff(q*.19+4.), n3 = ff(q*1.7), n4 = nn(q*9.);
        vec3 her = mix(vec3(.062,.082,.026), vec3(.135,.13,.052), smoothstep(.3,.72,n1*.6+n2*.4)); her *= .62 + n3*.62 + n4*.16;
        her = mix(her, vec3(.12,.095,.06)*(.6+n3*.7), smoothstep(.66,.78,n2)*.5);
        vec3 bos = vec3(.034,.045,.022)*(.6+n3*.9);
        float es = ff(vec2(yy*.34 + n1*5., (q.x+q.y)*.035)), gr = ff(q*.42 + yy*.3);
        vec3 roc = mix(vec3(.105,.1,.094), vec3(.3,.285,.265), es*.65+gr*.35); roc *= .62 + n3*.6;
        vec3 co = mix(her, bos, smoothstep(5., 20., yy + n2*12.));
        co = mix(co, her*.92, smoothstep(26., 34., yy + n1*12.));
        co = mix(co, roc, clamp(smoothstep(.17,.32,pe + (n2-.5)*.16) + smoothstep(33.,45., yy + n2*14.),0.,1.));
        co = mix(co, vec3(.78,.82,.88)*(.9+n3*.14), smoothstep(41.,50., yy + n1*16. - pe*34. + n2*6.));
        diffuseColor.rgb = co; vAlt = (n3*.16 + gr*.55*smoothstep(.12,.3,pe) + es*.9*smoothstep(.2,.4,pe)) * (1.-uNeu*.6);
        float grN =`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `vec3 dX = dFdx(-vViewPosition), dY = dFdy(-vViewPosition); float bX = dFdx(vAlt), bY = dFdy(vAlt);
         vec3 R1 = cross(dY, normal), R2 = cross(normal, dX); float de = dot(dX, R1);
         normal = normalize(abs(de)*normal - sign(de)*(bX*R1 + bY*R2)*.9);`,
      );
  };
  mTerreny.customProgramCacheKey = () => "terreny";
  const terreny = new THREE.Mesh(gt, mTerreny);
  terreny.receiveShadow = true;
  escena.add(terreny);

  await respira();

  /* riu */
  const gr = new THREE.PlaneGeometry(420, 1, 160, 6).rotateX(-PI / 2);
  const pr = gr.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pr.count; i++) {
    const x = riuX(pr.getX(i));
    pr.setXYZ(i, x, -1.45, riuZ(x) + pr.getZ(i) * 15);
  }
  gr.computeVertexNormals();
  const uAigua = { value: 0 };
  const mAigua = std(0x24413f, { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9 });
  mAigua.onBeforeCompile = (s) => {
    s.uniforms.uT = uAigua;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <project_vertex>", "#include <project_vertex>\nvP = transformed;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uT; varying vec3 vP;
        float hA(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
        float nA(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hA(i),hA(i+vec2(1,0)),f.x),mix(hA(i+vec2(0,1)),hA(i+vec2(1,1)),f.x),f.y); }
        float oA(vec2 q){ return nA(q*vec2(.7,1.5)-vec2(uT*1.5,0.))*.6 + nA(q*vec2(1.9,3.1)-vec2(uT*2.3,uT*.3))*.3 + nA(q*vec2(4.2,6.)-vec2(uT*3.4,0.))*.15; }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `vec2 q = vP.xz; float o0 = oA(q), oX = oA(q+vec2(.12,0.)) - o0, oZ = oA(q+vec2(0.,.12)) - o0;
         normal = normalize(normal + (viewMatrix * vec4(-oX*1.1, 0., -oZ*1.1, 0.)).xyz);`,
      )
      .replace("#include <color_fragment>", "#include <color_fragment>\nfloat es = smoothstep(.62,.86, nA(vP.xz*vec2(.45,1.9)-vec2(uT*1.3,0.))*.65 + nA(vP.xz*vec2(2.6,5.)-vec2(uT*2.6,0.))*.35) * .5; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55,.6,.6), es);");
  };
  const riu = new THREE.Mesh(gr, mAigua);
  escena.add(riu);

  await respira();

  /* ---------- arbres ---------- */
  const conjunt = (g: THREE.BufferGeometry, m: THREE.Material, llista: [number, number, number, number, THREE.Color?][], ombra: boolean) => {
    const im = new THREE.InstancedMesh(g, m, llista.length);
    const o = new THREE.Object3D();
    llista.forEach(([x, y, z, s, c], i) => {
      o.position.set(x, y, z);
      o.rotation.y = hash(x, z) * 6.3;
      o.scale.set(s, s * (0.9 + hash(z, x) * 0.35), s);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
      if (c) im.setColorAt(i, c);
    });
    im.castShadow = ombra;
    im.receiveShadow = ombra;
    im.userData.senseAO = true;
    im.frustumCulled = false;
    escena.add(im);
    return im;
  };
  const tronc = new THREE.CylinderGeometry(0.05, 0.19, 8.6, 7).translate(0, 4.2, 0);
  const troncF = mergeGeometries([
    new THREE.CylinderGeometry(0.07, 0.17, 3.4, 7).translate(0, 1.6, 0),
    ...[0.5, 2.4, 4.3].map((a) => new THREE.CylinderGeometry(0.03, 0.07, 1.9, 5).translate(0, 0.95, 0).rotateZ(0.6).rotateY(a).translate(0, 2.5, 0)),
  ]);
  const mAvet = ambNeu(tint(V.branca, 0xffffff), 0.5, true);
  const mLluny = ambNeu(tint(V.branca, 0xffffff), 0.5, true);
  mLluny.alphaTest = 0.1;
  const mFulla = ambNeu(tint(V.fulles, 0xffffff), 0.72, true);
  const mTronc = std(0x4b3d31, { roughness: 1 });
  const verds = [0x8c9a80, 0xa3ad8c, 0x76877a, 0xb1b18e].map((c) => new THREE.Color(c));
  const tardor = [0x9fb070, 0xb4b76a, 0x8aa268, 0xc9ab5a].map((c) => new THREE.Color(c));
  const lliure = (x: number, z: number) => {
    if (abs(z - riuZ(x)) < 6.5) return false;
    if (z > 20 && z < 34) return false; // carrer
    if (abs(x) < 25 && z > -10 && z < 22) return false; // parcel·la
    if (z >= 34 && z < 84 && abs(x) < 62) return false; // mirador: res davant de la càmera
    if (CASES.some(([a, b]) => hypot(x - a, z - b) < 8.5)) return false;
    return true;
  };
  const CASES: [number, number, number, number, number][] = [
    [-46, -6, 10, 5.6, 0.12], [-58, 12, 9, 5, -0.2], [47, -9, 11, 5.8, -0.1], [61, 9, 9, 5, 0.25], [-38, -30, 9, 5.4, 0.3], [35, -33, 10, 5.6, -0.25],
    [-70, 58, 9, 5, 0.1], [-46, 66, 10, 5.6, -0.3], [-14, 69, 9, 5.2, 0.15], [22, 70, 10, 5.6, 0.05], [52, 63, 9, 5, -0.2], [76, 40, 10, 5.4, 0.3],
  ];
  const aprop: [number, number, number, number, THREE.Color?][] = [], lluny: typeof aprop = [], caduc: typeof aprop = [];
  const total = mobil ? 1300 : 3200;
  for (let i = 0; i < total * 3 && lluny.length + aprop.length < total; i++) {
    const a = hash(i, 11) * 6.283, d = 24 + Math.pow(hash(i, 12), 0.8) * 230;
    const x = cos(a) * d * 1.15, z = sin(a) * d;
    if (!lliure(x, z)) continue;
    const y = altura(x, z);
    if (y > 34 + hash(i, 4) * 9) continue;
    if (d < 80 && soroll(x * 0.04 + 9, z * 0.04) < 0.42) continue;
    const s = 0.72 + hash(i, 5) * 0.75;
    (d < 62 ? aprop : lluny).push([x, y - 0.2, z, s, verds[(hash(i, 6) * 4) | 0]]);
  }
  for (const [x, z, s] of [[-24, 17, 1.1], [-20.5, 19, 0.85], [22.5, 17.5, 1.05], [26, 15, 1.3], [-27, 8, 1.35], [27.5, 5, 1.2], [-26, -4, 1.2], [26, -7, 1.35], [-13, 18.7, 0.72], [13.4, 18.7, 0.76], [-34, 19.5, 1.2], [36, 19, 1.1], [-44, 18.5, 1], [45, 20, 1.2]])
    caduc.push([x, altura(x, z) - 0.1, z, s, tardor[(hash(x, z) * 4) | 0]]);
  const mig = aprop.filter((_, i) => i % 2), altres = aprop.filter((_, i) => !(i % 2));
  conjunt(avet(mobil ? 14 : 23, mobil ? 6 : 8, 3, true), mAvet, mig, true);
  conjunt(avet(mobil ? 13 : 21, mobil ? 6 : 8, 8, true), mAvet, altres, true);
  conjunt(tronc, mTronc, aprop, true);
  conjunt(avet(mobil ? 10 : 13, 5, 5, false, false), mLluny, lluny, false);
  conjunt(capcada(mobil ? 130 : 240, 4, [[0, 4.4, 0, 1.35], [0.85, 3.7, 0.3, 0.95], [-0.8, 3.9, -0.35, 1], [0.15, 5.4, -0.2, 0.95], [-0.2, 3.5, 0.8, 0.8]], 0.95), mFulla, caduc, true);
  conjunt(troncF, mTronc, caduc, true);
  await respira();
  if (!mobil) {
    const mBri = ambNeu(V.bri, 0.2, true), blens: typeof aprop = [];
    for (let i = 0; i < 40000 && blens.length < 17000; i++) {
      const x = (hash(i, 31) - 0.5) * 92, z = -26 + hash(i, 32) * 47;
      if (abs(x) < 18.6 && z > -9 && z < 7.6) continue;
      if (abs(x) < 2.4 && z > 6) continue;
      if (CASES.some(([a, b]) => hypot(x - a, z - b) < 6.5)) continue;
      const k = 0.7 + hash(i, 35) * 0.5, din = abs(x) < 17.2 && z > 7 && z < 17.2;
      blens.push([x, altura(x, z) - 0.06, z, (din ? 0.13 : 0.3) * (0.7 + hash(i, 33) * 0.8), new THREE.Color(k * 0.62, k * 0.7, k * 0.42)]);
    }
    conjunt(mata(), mBri, blens, false).receiveShadow = true;
  }

  await respira();

  /* ---------- carrer, jardí i poble ---------- */
  const entorn = new Lot();
  entorn.caixa(mat.asfalt, 420, 0.12, 7.2, 0, 0.03, 27.5);
  entorn.caixa(mat.vorera, 420, 0.24, 2, 0, 0.08, 22.9);
  entorn.caixa(mat.vorera, 420, 0.24, 1.6, 0, 0.08, 31.9);
  for (let i = -36; i < 37; i++) entorn.caixa(mat.ratlla, 2.4, 0.02, 0.16, i * 5.6, 0.1, 27.5);
  for (let i = 0; i < 7; i++) entorn.caixa(mat.ratlla, 0.55, 0.02, 5.6, -3.2 + i * 1.05, 0.101, 27.5);
  entorn.caixa(mat.paviment, 34, 0.6, 14, 0, 0.3, -0.4, 3); // sòcol
  entorn.caixa(mat.paviment, 3.4, 0.16, 12, 0, 0.1, 16);
  for (const s of [-1, 1]) {
    entorn.caixa(mat.pedra, 0.4, 0.95, 10.5, s * 17.4, 0.48, 12.2, 3);
    entorn.caixa(mat.pedra, 15.2, 0.95, 0.4, s * 9.6, 0.48, 17.3, 3);
    for (let i = 0; i < 7; i++) entorn.geo(mat.planta, capcada(mobil ? 60 : 120, i + 9, [[-0.8, 0.7, 0, 0.55], [0, 0.72, 0.05, 0.6], [0.8, 0.7, 0, 0.55], [-0.4, 0.45, 0, 0.55], [0.5, 0.45, 0, 0.55]], 0.42).translate(s * (3.4 + i * 1.95), 0.1, 16.5));
    entorn.caixa(mat.fusta, 2.6, 0.12, 0.55, s * 3.6, 0.62, 14.4, 1);
    entorn.caixa(mat.fosc, 0.1, 0.5, 0.5, s * 3.6 - 1.1, 0.35, 14.4).caixa(mat.fosc, 0.1, 0.5, 0.5, s * 3.6 + 1.1, 0.35, 14.4);
  }
  const mFinPoble = std(0x2b3338, { roughness: 0.1, metalness: 0.7, emissive: 0xffa04a, emissiveIntensity: 0 });
  for (const [x, z, w, h, r] of CASES) {
    const y = altura(x, z), l = new Lot(), g = new THREE.Group(), d = w * 0.82;
    l.caixa(mat.pedra, w, h * 0.45 + 2, d, 0, h * 0.225 - 1, 0, 3).caixa(hash(x, z) > 0.45 ? mat.fusta : mat.blanc, w, h * 0.55, d, 0, h * 0.72, 0, 3);
    const f = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.7, 0), new THREE.Vector2(d / 2 + 0.7, 0), new THREE.Vector2(0, d * 0.42)]);
    const te = new THREE.ExtrudeGeometry(f, { depth: w + 1.4, bevelEnabled: false }).rotateY(PI / 2).translate(-w / 2 - 0.7, h - 0.02, 0);
    l.geo(mat.zinc, te);
    for (let i = -1; i < 2; i++) for (const py of [h * 0.28, h * 0.74]) for (const s of [-1, 1]) l.caixa(mFinPoble, 1.3, 1.25, 0.1, i * w * 0.29, py, s * (d / 2 + 0.02));
    l.caixa(mat.pedra, 0.8, 2.2, 0.8, w * 0.25, h + d * 0.36, -d * 0.12, 3);
    l.a(g);
    g.position.set(x, y, z);
    g.rotation.y = r;
    escena.add(g);
  }
  entorn.a(escena);

  await respira();

  /* fanals */
  const tH = texHalo();
  const halos: THREE.Sprite[] = [];
  const mBombeta = new THREE.MeshBasicMaterial({ color: 0xfff1d0 });
  const fan = new Lot();
  const posa = (x: number, y: number, z: number, s: number) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tH, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }));
    sp.position.set(x, y, z);
    sp.scale.setScalar(s);
    escena.add(sp);
    halos.push(sp);
  };
  for (let i = -5; i < 6; i++) {
    const x = i * 14 + 5;
    fan.cil(mat.fosc, 0.07, 4.6, x, 2.4, 22.2).caixa(mat.fosc, 0.12, 0.08, 1.3, x, 4.7, 22.8).caixa(mBombeta, 0.24, 0.05, 0.5, x, 4.64, 23.2);
    posa(x, 4.5, 23.2, 5.5);
  }
  for (const s of [-1, 1]) for (const z of [11.6, 15.4]) {
    fan.cil(mat.fosc, 0.06, 0.8, s * 2.1, 0.5, z).cil(mBombeta, 0.09, 0.14, s * 2.1, 0.95, z);
    posa(s * 2.1, 0.95, z, 2.2);
  }
  fan.a(escena, false);
  const llumEntrada = new THREE.PointLight(0xffc27a, 0, 26, 1.6);
  llumEntrada.position.set(0, 3, 12);
  escena.add(llumEntrada);

  /* ---------- edifici ---------- */
  const edifici = new THREE.Group();
  escena.add(edifici);
  interface Peca { pis: Pis; caixa: THREE.Mesh; vora: THREE.LineSegments; vidre: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial; ences: number }
  const peces: Peca[] = [];
  const plantes: THREE.Group[] = [];
  const PROF = [4.6, 2.6, 2.6, 2.6, 3];
  const tInt = texInterior();
  tInt.wrapS = tInt.wrapT = THREE.RepeatWrapping;
  const vidreBase = std(0xa3adb3, { roughness: 0.03, metalness: 1, transparent: true, opacity: 0.3, emissive: 0xff9d4d, emissiveMap: tInt, emissiveIntensity: 0, depthWrite: false });
  vidreBase.userData.metres = 2.8;
  const ambReflex = (m: THREE.MeshStandardMaterial) => {
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        "#include <opaque_fragment>",
        "float ref = dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(.45)); diffuseColor.a = clamp(diffuseColor.a + ref, 0., 1.);\n#include <opaque_fragment>",
      );
    };
    m.customProgramCacheKey = () => "vidre";
    return m;
  };

  const mobles = (l: Lot, p: Pis) => {
    const Y = 0.16;
    for (const e of p.estances) {
      const x = p.x + e.x, z = e.z;
      l.caixa(e.tipus === "bany" ? mat.rajola : mat.terra, e.w - 0.04, 0.05, e.d - 0.04, x, Y, z, 1.6);
      if (e.tipus === "dorm") {
        const g = e.w > 3 ? 1.6 : 1.35;
        l.caixa(mat.noguera, g + 0.2, 0.9, 0.1, x, Y + 0.45, z - e.d / 2 + 0.22, 1);
        l.caixa(mat.noguera, g + 0.1, 0.28, 2.1, x, Y + 0.18, z - e.d / 2 + 1.3, 1).caixa(mat.roba, g, 0.24, 2.02, x, Y + 0.42, z - e.d / 2 + 1.3);
        l.caixa(mat.manta, g + 0.06, 0.1, 1.15, x, Y + 0.56, z - e.d / 2 + 1.75);
        for (const s of [-1, 1]) {
          l.caixa(mat.roba, g * 0.42, 0.16, 0.42, x + s * g * 0.24, Y + 0.62, z - e.d / 2 + 0.55);
          if (e.w > 2.7) l.caixa(mat.noguera, 0.36, 0.42, 0.36, x + s * (g / 2 + 0.32), Y + 0.22, z - e.d / 2 + 0.42, 1);
        }
        l.caixa(mat.blanc, e.w * 0.62, 2.1, 0.5, x - e.w * 0.12, Y + 1.05, z + e.d / 2 - 0.36);
        l.caixa(mat.catifa, g + 0.9, 0.03, 1.3, x, Y + 0.04, z + 0.2);
      } else if (e.tipus === "bany") {
        l.caixa(mat.marbre, e.w - 0.4, 0.5, 0.75, x, Y + 0.25, z - e.d / 2 + 0.55).caixa(mat.rajola, e.w - 0.6, 0.06, 0.55, x, Y + 0.52, z - e.d / 2 + 0.55);
        l.caixa(mat.noguera, 0.5, 0.5, 1.1, x - e.w / 2 + 0.36, Y + 0.6, z + 0.5, 1).caixa(mat.marbre, 0.52, 0.08, 1.12, x - e.w / 2 + 0.36, Y + 0.88, z + 0.5);
        l.caixa(mat.marbre, 0.4, 0.42, 0.6, x + e.w / 2 - 0.4, Y + 0.24, z + 0.6);
      } else if (e.tipus === "cuina") {
        l.caixa(mat.blanc, 0.62, 0.9, e.d - 0.9, x - e.w / 2 + 0.42, Y + 0.45, z - 0.1).caixa(mat.negre, 0.66, 0.05, e.d - 0.9, x - e.w / 2 + 0.42, Y + 0.92, z - 0.1);
        l.caixa(mat.noguera, 0.62, 2.1, 0.8, x - e.w / 2 + 0.42, Y + 1.05, z - e.d / 2 + 0.55, 1);
        l.caixa(mat.noguera, 0.95, 0.9, 2.1, x + 0.35, Y + 0.45, z - 0.5, 1).caixa(mat.marbre, 1.1, 0.06, 2.3, x + 0.35, Y + 0.93, z - 0.5);
        for (const k of [-0.6, 0.1, 0.8]) l.cil(mat.sofa, 0.17, 0.08, x + 1.15, Y + 0.66, z - 0.6 + k).cil(mat.fosc, 0.03, 0.62, x + 1.15, Y + 0.32, z - 0.6 + k);
      } else if (e.tipus === "sala") {
        const cx = x + e.w * 0.16;
        l.caixa(mat.catifa, min(3.4, e.w - 0.8), 0.04, 2.5, cx, Y + 0.05, z + 0.55);
        l.caixa(mat.sofa, 2.5, 0.42, 0.95, cx, Y + 0.25, z - 0.75).caixa(mat.sofa, 2.5, 0.5, 0.25, cx, Y + 0.62, z - 1.12);
        l.caixa(mat.sofa, 0.92, 0.42, 1.7, cx + 0.8, Y + 0.25, z - 0.3).caixa(mat.sofa, 0.22, 0.32, 0.95, cx - 1.25, Y + 0.56, z - 0.75);
        l.caixa(mat.coixi, 0.45, 0.4, 0.16, cx - 0.8, Y + 0.66, z - 0.92, 2, 0.25).caixa(mat.manta, 0.45, 0.4, 0.16, cx + 0.75, Y + 0.66, z - 0.92, 2, -0.2);
        l.cil(mat.noguera, 0.5, 0.06, cx - 0.2, Y + 0.38, z + 0.75, 0.5, 24).cil(mat.fosc, 0.1, 0.34, cx - 0.2, Y + 0.2, z + 0.75);
        l.caixa(mat.noguera, 1.9, 0.4, 0.38, cx, Y + 0.3, z + e.d / 2 - 0.55, 1);
        const tx = x - e.w * 0.33;
        l.caixa(mat.noguera, 0.95, 0.07, 1.8, tx, Y + 0.76, z - 0.9, 1);
        for (const a of [-1, 1]) {
          l.caixa(mat.fosc, 0.07, 0.74, 0.07, tx, Y + 0.38, z - 0.9 + a * 0.7);
          for (const b of [-0.45, 0.45]) l.caixa(mat.roba, 0.42, 0.06, 0.42, tx + a * 0.72, Y + 0.46, z - 0.9 + b).caixa(mat.roba, 0.06, 0.45, 0.42, tx + a * 0.92, Y + 0.68, z - 0.9 + b);
        }
        l.cil(mat.blanc, 0.18, 0.36, x + e.w / 2 - 0.45, Y + 0.2, z + e.d / 2 - 0.6, 0.22).geo(mat.planta, capcada(26, 3, [[0, 0, 0, 0.42]], 0.5).translate(x + e.w / 2 - 0.45, Y + 0.95, z + e.d / 2 - 0.6));
      }
    }
    // envans, amb pas entre estances
    const Hv = 2.55;
    const zs = p.estances.find((e) => e.tipus === "cuina")!;
    const zEnva = zs.z - zs.d / 2;
    const nord = p.estances.filter((e) => e.z < zEnva);
    nord.forEach((e, i) => {
      const x = p.x + e.x;
      const buit = 0.85;
      l.caixa(mat.enva, e.w - buit, Hv, 0.1, x - buit / 2, Hv / 2 + 0.12, zEnva);
      if (i) l.caixa(mat.enva, 0.1, Hv, e.d, x - e.w / 2, Hv / 2 + 0.12, e.z);
    });
  };

  for (let f = 0; f < 5; f++) {
    const g = new THREE.Group();
    const y0 = BASE_Y + f * ALT;
    g.position.y = y0;
    edifici.add(g);
    plantes.push(g);
    const fila = PISOS.filter((p) => p.planta === f);
    const xa = min(...fila.map((p) => p.x - p.w / 2)), xb = max(...fila.map((p) => p.x + p.w / 2));
    const W = xb - xa, cx = (xa + xb) / 2, prof = PROF[f];
    const zS = FONS / 2, zN = -FONS / 2;
    const l = new Lot();
    // forjat amb voladís
    if (f) l.caixa(mat.llosa, W + 0.5, 0.26, FONS + prof + 0.3, cx, -0.01, prof / 2, 3);
    else l.caixa(mat.paviment, W + 1, 0.2, FONS + prof, cx, 0, prof / 2, 3);
    if (f) l.caixa(mat.fusta, W + 0.3, 0.05, prof - 0.1, cx, -0.16, zS + prof / 2, 2);
    const paret = f === 0 ? mat.pedra : f === 4 ? mat.fusta : mat.blanc;
    // façana nord amb finestres
    const buits = fila.flatMap((p) => p.estances.filter((e) => e.z < 0).map((e) => ({ x: p.x + e.x, w: e.tipus === "bany" ? 0.7 : 1.5, h: e.tipus === "bany" ? 0.8 : 1.5 })));
    let ux = xa;
    for (const b of [...buits, null]) {
      const fi = b ? b.x - b.w / 2 : xb;
      l.caixa(paret, fi - ux, ALT - 0.24, 0.28, (ux + fi) / 2, ALT / 2, zN + 0.14, 3);
      if (b) {
        const baix = 1.9 - b.h / 2;
        l.caixa(paret, b.w, baix - 0.1, 0.28, b.x, baix / 2 + 0.06, zN + 0.14, 3);
        const dalt = ALT - 0.12 - (1.9 + b.h / 2);
        l.caixa(paret, b.w, dalt, 0.28, b.x, ALT - 0.12 - dalt / 2, zN + 0.14, 3);
        ux = b.x + b.w / 2;
      }
    }
    // laterals: pany de fusta i finestra vertical
    for (const [sx, s] of [[xa, -1], [xb, 1]] as const) {
      l.caixa(paret, 0.28, ALT - 0.24, 4.2, sx - s * 0.14, ALT / 2, zN + 2.1, 3);
      l.caixa(f === 0 ? mat.pedra : mat.fusta, 0.3, ALT - 0.24, 3.2, sx - s * 0.13, ALT / 2, zS - 1.6, 2.4);
      l.caixa(mat.fosc, 0.1, ALT - 0.24, 0.1, sx - s * 0.1, ALT / 2, zN + 4.25).caixa(mat.fosc, 0.1, ALT - 0.24, 0.1, sx - s * 0.1, ALT / 2, zS - 3.25);
    }
    // façana sud per pis
    for (const p of fila) {
      const xe = p.x - p.w / 2, xd = p.x + p.w / 2;
      if (xe > xa + 0.1) l.caixa(paret, 0.24, ALT - 0.24, FONS - 0.3, xe, ALT / 2, 0, 3);
      const pany = f === 0 ? 1.1 : 1.5;
      const costat = (f + fila.indexOf(p)) % 2 ? -1 : 1;
      const px = costat < 0 ? xe + pany / 2 : xd - pany / 2;
      l.caixa(f === 0 ? mat.pedra : f === 4 ? mat.fusta : mat.blanc, pany, ALT - 0.24, 0.3, px, ALT / 2, zS - 0.15, 3);
      const gx0 = costat < 0 ? xe + pany : xe, gx1 = costat < 0 ? xd : xd - pany;
      const gw = gx1 - gx0, n = Math.round(gw / 1.9);
      l.caixa(mat.fosc, gw, 0.1, 0.16, (gx0 + gx1) / 2, ALT - 0.17, zS - 0.12).caixa(mat.fosc, gw, 0.08, 0.16, (gx0 + gx1) / 2, 0.17, zS - 0.12);
      for (let i = 0; i <= n; i++) l.caixa(mat.fosc, 0.07, ALT - 0.24, 0.13, gx0 + (gw * i) / n, ALT / 2, zS - 0.12);
      // gelosia de lamel·les
      if (f > 0 && f < 4) {
        const lx = costat < 0 ? xd - 1.3 : xe + 1.3;
        for (let i = 0; i < 9; i++) l.caixa(mat.fusta, 0.07, ALT - 0.36, 0.16, lx - 0.95 + i * 0.235, ALT / 2, zS + prof - 0.32, 1.5);
        l.caixa(mat.fosc, 2.2, 0.07, 0.2, lx, 0.2, zS + prof - 0.32).caixa(mat.fosc, 2.2, 0.07, 0.2, lx, ALT - 0.24, zS + prof - 0.32);
      }
      // terrassa: barana, separador i mobles
      if (f) {
        l.caixa(mat.barana, p.w - 0.1, 0.95, 0.04, p.x, 0.62, zS + prof - 0.08).caixa(mat.fosc, p.w, 0.04, 0.07, p.x, 1.12, zS + prof - 0.08);
        for (let i = 0; i <= Math.round(p.w / 1.6); i++) l.caixa(mat.fosc, 0.035, 1, 0.05, xe + (p.w * i) / Math.round(p.w / 1.6), 0.62, zS + prof - 0.08);
      }
      if (xe > xa + 0.1) l.caixa(mat.fusta, 0.1, f ? ALT - 0.3 : 1.6, prof - 0.35, xe, f ? ALT / 2 : 0.9, zS + prof / 2, 2);
      const mz = zS + prof * 0.45, mx = p.x + costat * p.w * 0.12;
      l.caixa(mat.noguera, 1.7, 0.36, 0.7, mx, 0.32, mz - 0.25, 1).caixa(mat.roba, 1.62, 0.16, 0.66, mx, 0.56, mz - 0.25).caixa(mat.roba, 1.62, 0.4, 0.16, mx, 0.76, mz - 0.55);
      l.cil(mat.noguera, 0.34, 0.05, mx + 1.5, 0.5, mz, 0.34, 18).cil(mat.fosc, 0.04, 0.4, mx + 1.5, 0.3, mz);
      const tx = p.x - costat * p.w * 0.38;
      l.caixa(mat.zinc, 1.3, 0.5, 0.45, tx, 0.38, zS + prof - 0.55);
      l.geo(mat.planta, capcada(mobil ? 24 : 44, f * 3 + 1, [[-0.4, 0, 0, 0.3], [0, 0.06, 0, 0.34], [0.42, 0, 0, 0.3]], 0.34).translate(tx, 0.82, zS + prof - 0.55));
      mobles(l, p);

      // vidre, un material per pis per encendre'l sol
      const mv = ambReflex(vidreBase.clone());
      const lv = new Lot();
      lv.caixa(mv, gw, ALT - 0.3, 0.05, (gx0 + gx1) / 2, ALT / 2, zS - 0.12);
      for (const e of p.estances) if (e.z < 0) lv.caixa(mv, e.tipus === "bany" ? 0.7 : 1.5, e.tipus === "bany" ? 0.8 : 1.5, 0.05, p.x + e.x, 1.9, zN + 0.14);
      if (xe < xa + 0.1) lv.caixa(mv, 0.05, ALT - 0.3, 2.95, xa + 0.1, ALT / 2, zN + 5.7);
      if (xd > xb - 0.1) lv.caixa(mv, 0.05, ALT - 0.3, 2.95, xb - 0.1, ALT / 2, zN + 5.7);
      lv.a(g, false);
      // cortines recollides als costats i, en alguns pisos, corregudes
      const lc = new Lot(), corre = hash(p.x, f + 2) > 0.62;
      const tros = (cxx: number, w: number) => lc.geo(mat.cortina, new THREE.PlaneGeometry(w, ALT - 0.4).translate(cxx, ALT / 2, zS - 0.42));
      tros(gx0 + 0.45, 0.8);
      tros(gx1 - 0.45, 0.8);
      if (corre) tros(gx0 + gw * 0.42, gw * 0.36);
      lc.a(g, false);

      const gb = new THREE.BoxGeometry(p.w - 0.06, ALT - 0.06, FONS + prof + 0.1);
      const caixa = new THREE.Mesh(gb, new THREE.MeshBasicMaterial({ color: COLOR_ESTAT[p.estat], transparent: true, opacity: 0, depthWrite: false }));
      caixa.position.set(p.x, ALT / 2, prof / 2);
      caixa.userData.id = p.id;
      const vora = new THREE.LineSegments(new THREE.EdgesGeometry(gb), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
      vora.position.copy(caixa.position);
      g.add(caixa, vora);
      peces.push({ pis: p, caixa, vora, vidre: mv, ences: hash(f * 3.3, p.x) > 0.3 ? 0.6 + hash(p.x, f) * 0.6 : 0.03 });
    }
    l.a(g);
    await respira();
  }

  /* coberta: dos vessants asimètrics de zinc amb sota de fusta */
  const coberta = new THREE.Group();
  coberta.position.y = BASE_Y + 5 * ALT;
  {
    const l = new Lot();
    const prof = PROF[4], z0 = -FONS / 2 - 1.1, z1 = FONS / 2 + prof + 0.7;
    const vessant = (x0: number, y0: number, x1: number, y1: number) => {
      const len = hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
      for (const [m, h, o] of [[mat.zinc, 0.2, 0.2], [mat.fusta, 0.08, 0.05]] as const) {
        const b = new THREE.BoxGeometry(len, h, z1 - z0);
        const uv = b.attributes.uv as THREE.BufferAttribute;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 6);
        b.translate(0, o, 0).rotateZ(a).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
        l.geo(m, b);
      }
      const n = floor(len / 0.9);
      for (let i = 1; i < n; i++) {
        const b = new THREE.BoxGeometry(0.05, 0.08, z1 - z0).translate(-len / 2 + (i * len) / n, 0.33, 0).rotateZ(a).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
        l.geo(mat.zinc, b);
      }
    };
    const crestaX = -5.2, crestaY = 4.3, valX = 1.4, valY = 1.35, cim2X = 8.6, cim2Y = 3.3;
    vessant(-13.4, -0.15, crestaX, crestaY);
    vessant(crestaX, crestaY, valX, valY);
    vessant(valX, valY, cim2X, cim2Y);
    vessant(cim2X, cim2Y, 13, -0.15);
    // timpans: nord de fusta, sud de vidre
    const timpa = new THREE.Shape([[-12.2, 0], [12, 0], [12, 0.62], [cim2X, cim2Y - 0.06], [valX, valY - 0.06], [crestaX, crestaY - 0.06], [-12.2, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)));
    l.geo(mat.fusta, new THREE.ExtrudeGeometry(timpa, { depth: 0.2, bevelEnabled: false }).scale(1, 1, 1).translate(0, 0, -FONS / 2 + 0.05));
    const mvT = ambReflex(vidreBase.clone());
    l.geo(mvT, new THREE.ExtrudeGeometry(timpa, { depth: 0.05, bevelEnabled: false }).translate(0, 0, FONS / 2 - 0.12));
    for (const [x, h] of [[-9, 2.3], [-7, 3.3], [crestaX, 4.25], [-3, 3.3], [-1, 2.4], [valX, 1.3], [3.8, 1.95], [6.2, 2.6], [cim2X, 3.2], [10.4, 1.8]]) l.caixa(mat.fosc, 0.08, h, 0.14, x, h / 2, FONS / 2 - 0.08);
    l.caixa(mat.llosa, 25.2, 0.2, FONS, -0.1, -0.02, 0, 3).caixa(mat.fosc, 24.4, 0.12, 0.18, -0.1, 0.06, FONS / 2 - 0.08);
    l.caixa(mat.pedra, 1.1, 2.4, 1.1, -8.4, 3.6, -2.6, 3).caixa(mat.zinc, 1.3, 0.12, 1.3, -8.4, 4.86, -2.6);
    l.a(coberta);
    peces.push({ pis: { id: "", planta: 9 } as Pis, caixa: new THREE.Mesh(), vora: new THREE.LineSegments(), vidre: mvT, ences: 0.75 });
  }
  edifici.add(coberta);
  amagats.push(edifici);
  // cobertes planes de les plantes que sobresurten sota l'àtic
  {
    const l = new Lot();
    for (const s of [-1, 1]) l.caixa(mat.zinc, 2.7, 0.3, FONS + 0.2, s * 13.7 + 0.35, 4 * ALT + BASE_Y + 0.05, 0);
    l.a(plantes[4]);
    plantes[4].children.slice(-1).forEach((c) => (c.position.y -= BASE_Y + 4 * ALT));
  }

  /* etiquetes de les estances */
  const etiquetes = new THREE.Group();
  escena.add(etiquetes);
  amagats.push(etiquetes);
  const posaEtiquetes = (p: Pis | null) => {
    etiquetes.children.slice().forEach((c) => {
      const m = (c as THREE.Sprite).material;
      m.map?.dispose();
      m.dispose();
      etiquetes.remove(c);
    });
    if (!p) return;
    for (const e of p.estances) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texEtiqueta(op.nomEstanca(e.nom), `${(e.w * e.d * 0.94).toFixed(1).replace(".", ",")} m²`), depthTest: false, transparent: true, opacity: 0, fog: false, toneMapped: false }));
      s.position.set(p.x + e.x, BASE_Y + p.planta * ALT + 2.9, e.z + (e.tipus === "bany" ? 0.9 : 0));
      const k = (e.tipus === "bany" ? 1.5 : 2.15) * (camera.aspect < 0.75 ? 1.35 : 1);
      s.scale.set(k, k * 0.375, 1);
      s.renderOrder = 10;
      etiquetes.add(s);
    }
  };

  /* neu que cau */
  const NF = mobil ? 700 : 1800;
  const gf = new THREE.BufferGeometry();
  const pf = new Float32Array(NF * 3);
  for (let i = 0; i < NF; i++) pf.set([(hash(i, 1) - 0.5) * 90, hash(i, 2) * 45, (hash(i, 3) - 0.5) * 80 + 8], i * 3);
  gf.setAttribute("position", new THREE.BufferAttribute(pf, 3));
  const mf = new THREE.PointsMaterial({ color: 0xffffff, size: 0.2, transparent: true, opacity: 0, depthWrite: false, map: texHalo(), sizeAttenuation: true });
  mf.map!.colorSpace = THREE.NoColorSpace;
  const flocs = new THREE.Points(gf, mf);
  flocs.frustumCulled = false;
  escena.add(flocs);

  /* ---------- postprocés: ombres de contacte ---------- */
  let composer: EffectComposer | null = null, ao: GTAOPass | null = null;
  if (!mobil) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(escena, camera));
    ao = new GTAOPass(escena, camera, 4, 4);
    ao.updateGtaoMaterial({ radius: 1.5, distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 14, distanceFallOff: 1, screenSpaceRadius: false });
    ao.blendIntensity = 0.95;
    const priv = ao as unknown as { _overrideVisibility: () => void; _visibilityCache: THREE.Object3D[] };
    const propi = priv._overrideVisibility.bind(ao);
    priv._overrideVisibility = () => {
      propi();
      escena.traverse((o) => {
        if (o.visible && (o.userData.senseAO || (o as THREE.Sprite).isSprite)) {
          o.visible = false;
          priv._visibilityCache.push(o);
        }
      });
    };
    composer.addPass(ao);
    composer.addPass(new OutputPass());
  }
  cel.userData.senseAO = true;
  peces.forEach((p) => (p.caixa.userData.senseAO = true));

  /* ---------- estat i animació ---------- */
  let hObj = op.hora, h = op.hora, neuObj = 0, vista: Vista = "edifici", triat: Pis | null = null, filtre: Set<string> | null = null, sobre: string | null = null;
  let actiu = true, tocat = op.quiet, darrerToc = 0;
  const cam = { az: -0.95, pol: 1.18, d: 120, tx: 0, ty: 10, tz: 0 };
  const obj = { az: 0.52, pol: 1.5, d: 57, tx: 0, ty: 9.4, tz: 2 };
  let zoomK = 1, desp = 0, despY = 0;
  const base = () => (camera.aspect < 0.75 ? 1.5 : camera.aspect < 1.1 ? 1.3 : camera.aspect < 1.5 ? 1.08 : 1);
  const enquadra = () => {
    const k = base();
    if (vista === "pis" && triat) {
      obj.tx = triat.x;
      obj.ty = BASE_Y + triat.planta * ALT + 0.6;
      obj.tz = 0.6;
      obj.d = k > 1.4 ? 14 + triat.w * 1.7 : 27 * (k > 1.2 ? k * 0.92 : 1);
      obj.pol = 0.62;
      obj.az = Math.round((cam.az - 0.32) / (2 * PI)) * 2 * PI + 0.32;
    } else if (vista === "plantes") {
      Object.assign(obj, { tx: 0, ty: 15.5, tz: 1, d: 92 * k, pol: 1.36 });
    } else if (triat) {
      Object.assign(obj, { tx: triat.x * 0.7, ty: BASE_Y + triat.planta * ALT + 1.5, tz: 4, d: 42 * k, pol: 1.36 });
      obj.az = Math.round((cam.az - 0.3) / (2 * PI)) * 2 * PI + (triat.x > 3 ? 0.5 : triat.x < -3 ? -0.42 : 0.3);
    } else Object.assign(obj, { tx: 0, ty: 9.4, tz: 2, d: 57 * k, pol: 1.5 });
  };

  const dirSol = new THREE.Vector3();
  const C = (n: number) => new THREE.Color(n);
  const PAL = {
    dia: { dalt: C(0x3f78bd), baix: C(0xc3d6e6), sol: C(0xfff1dc), boira: C(0xb4c8dc) },
    or: { dalt: C(0x4f82bb), baix: C(0xffa95a), sol: C(0xff8436), boira: C(0xe0a878) },
    nit: { dalt: C(0x0a1430), baix: C(0x2a3f66), sol: C(0x9db8ff), boira: C(0x1c2b4a) },
  };
  let envH = -9, envN = -9;
  const llum = () => {
    const t = (h - 6.6) / (20.8 - 6.6); // 0 alba, 1 posta
    const elev = sin(clamp(t, -0.12, 1.12) * PI) * (neuObj ? 0.62 : 0.98);
    const az = (t - 0.5) * 2.7;
    dirSol.set(-sin(az), max(elev, -0.25), cos(az) * 0.9).normalize();
    const nit = suau(0.1, -0.13, elev), or = suau(0.5, 0.1, elev) * (1 - nit);
    const mescla = (k: keyof typeof PAL.dia, o: THREE.Color) => o.copy(PAL.dia[k]).lerp(PAL.or[k], or).lerp(PAL.nit[k], nit);
    mescla("dalt", uCel.dalt.value);
    mescla("baix", uCel.baix.value);
    mescla("sol", uCel.brillo.value).multiplyScalar(1 - nit * 0.8);
    uCel.sol.value.copy(dirSol);
    uCel.nit.value = nit;
    mescla("boira", (escena.fog as THREE.Fog).color);
    mescla("sol", sol.color);
    const d = nit > 0.5 ? new THREE.Vector3(-0.45, 0.75, 0.5).normalize() : dirSol;
    sol.position.set(d.x * 110, max(d.y, 0.09) * 110, d.z * 110);
    sol.intensity = nit > 0.5 ? 0.8 * suau(0.5, 1, nit) : 7.4 * suau(-0.03, 0.2, elev);
    amb.intensity = 0.12;
    escena.environmentIntensity = 0.62 + nit * 0.3;
    renderer.toneMappingExposure = 1.06 + nit * 0.8 + or * 0.3 - uNeu.value * 0.3 * (1 - nit);
    const vesp = suau(0.24, -0.05, elev);
    for (const p of peces) {
      const enc = p.ences > 0.1;
      p.vidre.emissiveIntensity = enc ? vesp * p.ences * 0.34 : 0;
      p.vidre.opacity = 0.42 + (enc ? -0.32 : 0.45) * vesp;
    }
    for (const m of deDins) {
      m.emissiveIntensity = vesp * 0.85;
      m.envMapIntensity = vista === "pis" ? 0.95 : 0.26;
    }
    mFinPoble.emissiveIntensity = vesp * 1.3;
    for (const s of halos) s.material.opacity = vesp * 0.5;
    llumEntrada.intensity = vesp * 60;
    mBombeta.color.setScalar(0.55 + vesp * 1.6);
    renderer.shadowMap.needsUpdate = true;
  };

  let t0 = performance.now(), ant = t0, raf = 0, envT = 0, mou0 = "", pesat = false, simple = mobil;
  const mesura = { t: t0, n: 0, mal: 0 };
  const dibuixaFotograma = () => {
    if (composer) composer.render();
    else renderer.render(escena, camera);
  };
  const posaNivell = (n: number) => {
    nivell = n;
    const q = nivells[n];
    ratio = min(dpr, q.ratio);
    renderer.setPixelRatio(ratio);
    if (ao) ao.enabled = q.ao;
    if (sol.shadow.mapSize.x !== q.ombra) {
      sol.shadow.mapSize.set(q.ombra, q.ombra);
      sol.shadow.map?.dispose();
      sol.shadow.map = null;
      renderer.shadowMap.needsUpdate = true;
    }
    mida();
  };

  const pinta = (ara: number) => {
    raf = requestAnimationFrame(pinta);
    const dt = min(0.12, (ara - ant) / 1000);
    ant = ara;
    if (!actiu) return;
    // si l'aparell va just, baixa la qualitat de seguida: compta fotogrames per temps real
    mesura.n++;
    if (ara - mesura.t > 600) {
      const fps = (mesura.n * 1000) / (ara - mesura.t);
      mesura.mal = fps < 27 ? mesura.mal + 1 : 0;
      mesura.t = ara;
      mesura.n = 0;
      if (mesura.mal > 1) {
        mesura.mal = 0;
        if (nivell < nivells.length - 1) posaNivell(nivell + 1);
        else pesat = true;
      }
    }
    const T = (ara - t0) / 1000;
    const k = 1 - exp(-dt * 3.4);

    if (abs(hObj - h) > 0.004) {
      h += (hObj - h) * (1 - exp(-dt * 5));
      llum();
    }
    if (abs(neuObj - uNeu.value) > 0.003) {
      uNeu.value += (neuObj - uNeu.value) * (1 - exp(-dt * 2.4));
      llum();
    }
    // els reflexos es refan quan l'hora s'atura o, com a molt, dos cops per segon
    if ((abs(envH - h) > 0.12 || abs(envN - neuObj) > 0.5) && (abs(hObj - h) < 0.03 || ara - envT > 500)) {
      envH = h;
      envN = neuObj;
      envT = ara;
      refesEnv(simple ? [cel, terreny] : undefined);
    }

    if (!pesat && !tocat && vista !== "pis") obj.az += dt * 0.07;
    else if (!pesat && !op.quiet && vista === "edifici" && !triat && ara - darrerToc > 9000) obj.az += dt * 0.07;
    const kc = 1 - exp(-dt * 3.2);
    cam.az += (obj.az - cam.az) * kc;
    cam.pol += (obj.pol - cam.pol) * kc;
    cam.d += (obj.d * zoomK - cam.d) * kc;
    cam.tx += (obj.tx - cam.tx) * kc;
    cam.ty += (obj.ty - cam.ty) * kc;
    cam.tz += (obj.tz - cam.tz) * kc;
    const cy = cos(cam.pol) * cam.d + cam.ty, r = sin(cam.pol) * cam.d;
    const px = cam.tx + sin(cam.az) * r, pz = cam.tz + cos(cam.az) * r;
    camera.position.set(px, max(cy, altura(px, pz) + 2.5), pz);
    camera.lookAt(cam.tx, cam.ty, cam.tz);
    // a l'ordinador, la llista de pisos ocupa l'esquerra: l'edifici es desplaça a la dreta
    const W = contenidor.clientWidth, A = contenidor.clientHeight, dObj = W < 1024 ? 0 : vista === "pis" ? 0.09 : triat ? 0 : -0.085;
    desp += (dObj - desp) * kc;
    // al mòbil, la fitxa del pis tapa la part de baix: la vista puja
    despY += ((W < 768 && triat ? 0.17 : W < 768 ? 0.03 : 0.065) - despY) * kc;
    if (abs(desp) > 0.0005 || abs(despY) > 0.0005) camera.setViewOffset(W, A, desp * W, despY * A, W, A);
    else if (camera.view?.enabled) camera.clearViewOffset();

    // plantes: vista per plantes i pis obert
    for (let f = 0; f <= 5; f++) {
      const g = f < 5 ? plantes[f] : coberta;
      const casa = BASE_Y + f * ALT;
      let y = casa;
      if (vista === "plantes") y += f * 3.3;
      const amunt = vista === "pis" && triat && f > triat.planta;
      if (amunt) y += 34 + f * 2;
      g.position.y += (y - g.position.y) * (amunt ? 1 - exp(-dt * 2.6) : k);
      g.visible = !(amunt && g.position.y > casa + 27);
      if (abs(g.position.y - y) > 0.01) renderer.shadowMap.needsUpdate = true;
    }

    for (const p of peces) {
      if (!p.pis.id) continue;
      const mc = p.caixa.material as THREE.MeshBasicMaterial, mv = p.vora.material as THREE.LineBasicMaterial;
      const es = triat?.id === p.pis.id, dins = !filtre || filtre.has(p.pis.id);
      let o = 0, v = 0;
      if (vista === "pis") v = es ? 0.0 : 0;
      else if (es) {
        o = 0.34 + sin(T * 3) * 0.06;
        v = 1;
      } else if (vista === "estat" || filtre) {
        o = dins ? 0.42 : 0.02;
        v = dins ? 0.7 : 0;
      } else if (sobre === p.pis.id) {
        o = 0.22;
        v = 0.9;
      }
      mc.color.set(es ? 0xb6f13a : COLOR_ESTAT[p.pis.estat]);
      mc.opacity += (o - mc.opacity) * k * 1.6;
      mv.opacity += (v - mv.opacity) * k * 1.6;
      p.caixa.visible = mc.opacity > 0.01;
      p.vora.visible = mv.opacity > 0.01;
    }
    const oe = vista === "pis" ? 1 : 0;
    for (const s of etiquetes.children) {
      const m = (s as THREE.Sprite).material;
      m.opacity += (oe - m.opacity) * k * (oe && abs(cam.d - obj.d * zoomK) > 8 ? 0.1 : 1);
    }

    uAigua.value = T;
    uCel.t.value = T;
    mf.opacity += ((neuObj ? 0.85 : 0) - mf.opacity) * k;
    flocs.visible = mf.opacity > 0.02;
    if (flocs.visible) {
      for (let i = 0; i < NF; i++) {
        pf[i * 3 + 1] -= dt * (1.6 + (i % 7) * 0.22);
        pf[i * 3] += sin(T * 0.8 + i) * dt * 0.5;
        if (pf[i * 3 + 1] < 0) pf[i * 3 + 1] = 45;
      }
      gf.attributes.position.needsUpdate = true;
    }
    // sense targeta gràfica: només es redibuixa quan alguna cosa canvia
    if (pesat) {
      const ara0 = [cam.az, cam.pol, cam.d, cam.tx, cam.ty, h, uNeu.value, ...plantes.map((g) => g.position.y), ...peces.map((p) => (p.pis.id ? (p.caixa.material as THREE.Material).opacity : 0))].map((x) => x.toFixed(2)).join();
      if (ara0 === mou0) return;
      mou0 = ara0;
    }
    dibuixaFotograma();
  };
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  /* ---------- interacció ---------- */
  const mida = () => {
    const w = contenidor.clientWidth, a = contenidor.clientHeight;
    if (!w || !a) return;
    renderer.setSize(w, a, false);
    if (composer) {
      composer.setPixelRatio(ratio);
      composer.setSize(w, a);
    }
    camera.aspect = w / a;
    camera.fov = camera.aspect < 0.75 ? 40 : 32;
    camera.updateProjectionMatrix();
    enquadra();
  };
  const raig = new THREE.Raycaster(), punt = new THREE.Vector2();
  const quin = (e: PointerEvent) => {
    if (vista === "pis") return null;
    const r = tela.getBoundingClientRect();
    punt.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raig.setFromCamera(punt, camera);
    const c = peces.filter((p) => p.pis.id).map((p) => p.caixa);
    c.forEach((m) => (m.visible = true));
    return (raig.intersectObjects(c, false)[0]?.object.userData.id as string | undefined) ?? null;
  };
  let arr: { x: number; y: number; az: number; pol: number; mogut: boolean } | null = null;
  const baixa = (e: PointerEvent) => {
    if (e.button) return;
    arr = { x: e.clientX, y: e.clientY, az: obj.az, pol: obj.pol, mogut: false };
    tocat = true;
    darrerToc = performance.now();
    if (e.pointerType === "mouse") tela.setPointerCapture(e.pointerId);
    tela.style.cursor = "grabbing";
  };
  const mou = (e: PointerEvent) => {
    if (!arr) {
      if (e.pointerType === "mouse") {
        const q = quin(e);
        if (q !== sobre) {
          sobre = q;
          tela.style.cursor = q ? "pointer" : "grab";
          op.alPassar?.(q);
        }
      }
      return;
    }
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (hypot(dx, dy) > 6) arr.mogut = true;
    darrerToc = performance.now();
    obj.az = arr.az - dx * 0.0062;
    if (e.pointerType === "mouse") obj.pol = clamp(arr.pol - dy * 0.0045, 0.35, 1.47);
  };
  const puja = (e: PointerEvent) => {
    const clic = arr && !arr.mogut;
    arr = null;
    tela.style.cursor = "grab";
    if (clic && e.type === "pointerup") op.alTriar(quin(e));
  };
  const surt = () => {
    sobre = null;
    op.alPassar?.(null);
  };
  tela.addEventListener("pointerdown", baixa);
  tela.addEventListener("pointermove", mou);
  tela.addEventListener("pointerup", puja);
  tela.addEventListener("pointercancel", puja);
  tela.addEventListener("pointerleave", surt);
  const ro = new ResizeObserver(mida);
  ro.observe(contenidor);

  mida();
  llum();
  // arrenca al mateix enquadrament que la foto de càrrega, un pas enrere
  Object.assign(cam, obj);
  if (!op.quiet) Object.assign(cam, { d: obj.d * 1.12, az: obj.az - 0.1 });
  camera.position.set(cam.tx + sin(cam.az) * sin(cam.pol) * cam.d, cos(cam.pol) * cam.d + cam.ty, cam.tz + cos(cam.az) * sin(cam.pol) * cam.d);
  camera.lookAt(cam.tx, cam.ty, cam.tz);

  /* tot el que és lent es fa aquí, darrere la foto: compilar, pujar textures i triar la qualitat */
  refesEnv([cel]);
  await respira();
  if (composer) renderer.setRenderTarget(composer.readBuffer);
  let compila: Promise<unknown> = renderer.compileAsync(escena, camera);
  renderer.setRenderTarget(null);
  await compila;
  if (mobil) {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    renderer.setRenderTarget(rt);
    compila = renderer.compileAsync(terreny, camera, escena);
    renderer.setRenderTarget(null);
    await compila;
    rt.dispose();
  }
  for (const m of Object.values(M)) {
    for (const x of [m.map, m.normalMap, m.roughnessMap]) if (x) renderer.initTexture(x);
    await respira();
  }
  const gl = renderer.getContext(), px = new Uint8Array(4);
  const cost = () => {
    const a = performance.now();
    dibuixaFotograma();
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return performance.now() - a;
  };
  // sense targeta gràfica no cal provar totes les qualitats: directe a la més lleugera
  if (cost() > 1200) {
    simple = true;
    posaNivell(nivells.length - 1);
  }
  await respira();
  refesEnv(simple ? [cel, terreny] : undefined);
  envH = h;
  envN = neuObj;
  for (;;) {
    await respira();
    cost();
    await respira();
    const c = min(cost(), cost());
    if (c < 26 || nivell === nivells.length - 1) {
      pesat = c > 70;
      break;
    }
    posaNivell(c > 250 ? nivells.length - 1 : c > 90 ? min(nivell + 2, nivells.length - 1) : nivell + 1);
  }
  t0 = ant = mesura.t = performance.now();
  raf = requestAnimationFrame(pinta);

  return {
    hora: (v) => {
      hObj = v;
    },
    hivern: (v) => {
      neuObj = v ? 1 : 0;
    },
    vista: (v, id) => {
      vista = v;
      if (id !== undefined) triat = id ? (PISOS.find((p) => p.id === id) ?? null) : null;
      if (v === "pis" && !triat) vista = "edifici";
      posaEtiquetes(vista === "pis" ? triat : null);
      tocat = true;
      darrerToc = performance.now();
      zoomK = 1;
      enquadra();
      llum();
    },
    zoom: (d) => {
      zoomK = clamp(zoomK * (d > 0 ? 0.82 : 1.22), 0.5, 1.5);
      tocat = true;
      darrerToc = performance.now();
    },
    filtra: (ids) => {
      filtre = ids;
    },
    visible: (v) => {
      actiu = v;
      ant = mesura.t = performance.now();
      mesura.n = 0;
    },
    mida,
    destrueix: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      escena.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const ms = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        ms.forEach((x) => {
          (x as THREE.MeshStandardMaterial).map?.dispose();
          x.dispose();
        });
      });
      envRT?.dispose();
      ao?.dispose();
      composer?.dispose();
      pmrem.dispose();
      renderer.dispose();
      tela.remove();
    },
  };
};
