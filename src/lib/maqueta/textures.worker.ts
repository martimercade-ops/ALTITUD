import { dibuixa, type NomTextura } from "@/lib/maqueta/textures";

self.onmessage = (e: MessageEvent<{ nom: NomTextura; N: number }>) => {
  const d = dibuixa(e.data.nom, e.data.N);
  (self as unknown as { postMessage: (m: unknown, t: Transferable[]) => void }).postMessage(d, [d.color.buffer, d.normal.buffer, d.rugositat.buffer] as Transferable[]);
};
