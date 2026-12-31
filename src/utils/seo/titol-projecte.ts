import type { Project } from "@/data/mocks/projects";

const minuscula = (s: string) => (/^[A-ZÀ-Ý]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1));

/** «Web, botiga online i SEO per a Espai d'Or, Andorra la Vella | Altitud Digital» */
export const titolProjecte = (p: Project) => {
  const s = p.services.slice(0, 3).map((x, i) => (i ? minuscula(x) : x));
  const que = s.length > 1 ? `${s.slice(0, -1).join(", ")} i ${s.at(-1)}` : s[0];
  return `${que} per a ${p.name}${/andorra/i.test(p.name) && !p.lloc ? "" : `, ${p.lloc ?? "Andorra"}`} | Altitud Digital`;
};
