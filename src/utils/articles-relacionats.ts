/**
 * Tres articles per continuar llegint: primer els de la mateixa categoria i després els següents
 * de la llista (en cercle), perquè cap article quedi sense enllaços interns.
 */
export const articlesRelacionats = <A extends { slug: string; categoria: string }>(tots: A[], a: A, n = 3): A[] => {
  const i = tots.findIndex((x) => x.slug === a.slug);
  const seguents = [...tots.slice(i + 1), ...tots.slice(0, i)];
  const propers = seguents.slice(0, n - 1);
  const mateixTema = seguents.find((x) => x.categoria === a.categoria && !propers.includes(x));
  return [...(mateixTema ? [mateixTema] : []), ...propers, ...seguents.slice(n - 1)].filter((x, j, l) => l.indexOf(x) === j).slice(0, n);
};
