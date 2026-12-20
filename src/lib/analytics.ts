/** Propietat «altitudigital.com» de Google Analytics */
export const GA_ID = "G-WXQWR7B60W";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Envia un esdeveniment. Si el visitant no ha acceptat l'analítica, no fa res. Mai hi posem dades personals. */
export const track = (nom: string, params: Record<string, string> = {}) => {
  if (typeof window !== "undefined") window.gtag?.("event", nom, params);
};
