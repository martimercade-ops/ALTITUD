/** Les set lletres d'ALTITUD: els valors de l'equip i el mètode de treball */

export type LletraAltitud = { lletra: string; paraula: string; text: string; fase?: string };

export const valorsAltitud: LletraAltitud[] = [
  { lletra: "A", paraula: "Autenticitat", text: "Som com som. Et diem les coses clares i fem un màrqueting que s'assembla a la teva marca, no a una plantilla." },
  { lletra: "L", paraula: "Lleialtat", text: "Ens hi posem com si el negoci fos nostre. Per això molts clients fa anys que creixen amb nosaltres." },
  { lletra: "T", paraula: "Transparència", text: "Preus clars, informes que s'entenen i sempre saps en què estem treballant." },
  { lletra: "I", paraula: "Innovació", text: "IA, automatitzacions i eines noves abans que siguin tendència, sempre al servei del teu negoci." },
  { lletra: "T", paraula: "Talent local", text: "Un equip jove i andorrà que coneix el país, la seva gent i les set parròquies." },
  { lletra: "U", paraula: "Utilitat", text: "Cada acció ha de servir per a alguna cosa: més clients, més vendes o menys feina per a tu." },
  { lletra: "D", paraula: "Determinació", text: "No parem fins a fer cim. I quan hi arribem, ja en busquem un altre." },
];

export const metodeAltitud: LletraAltitud[] = [
  { lletra: "A", paraula: "Anàlisi", text: "Auditem la web, les xarxes i la competència per saber d'on partim.", fase: "01 Diagnòstic" },
  { lletra: "L", paraula: "Local", text: "Coneixem el mercat andorrà, parròquia per parròquia, i el que funciona aquí.", fase: "01 Diagnòstic" },
  { lletra: "T", paraula: "Tribu", text: "Definim a qui parlem, què necessita i què el fa decidir.", fase: "02 Estratègia" },
  { lletra: "I", paraula: "Identitat", text: "Trobem el missatge, el to i allò que et fa únic davant la competència.", fase: "02 Estratègia" },
  { lletra: "T", paraula: "Tecnologia", text: "Web, IA, automatitzacions i CRM a mida perquè tot funcioni sol.", fase: "03 Execució" },
  { lletra: "U", paraula: "Unió", text: "Fem que xarxes, web, SEO i publicitat treballin junts, amb una sola veu.", fase: "03 Execució" },
  { lletra: "D", paraula: "Dades", text: "Mesurem, aprenem i optimitzem cada mes amb informes que s'entenen.", fase: "04 Resultats" },
];
