import nodemailer from "nodemailer";
import { z } from "zod";

import { getServerEnv } from "@/env";
import { ApiError, handle } from "@/lib/api";
import {
  analitzaContingut,
  LLINDAR_SPAM,
  limitSuperat,
  MIDA_MAXIMA,
  origenValid,
  TEMPS_MINIM_MS,
} from "@/lib/antispam";
import { dbConfigurada } from "@/lib/panell/db";
import { creaLead } from "@/lib/panell/leads";

const contactSchema = z
  .object({
  name: z.string().trim().min(1).max(100),
  surname: z.string().trim().max(100).optional().default(""),
  company: z.string().trim().max(150).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  /** Correu o telèfon: n'hi ha prou amb un dels dos */
  email: z.union([z.literal(""), z.email().max(200)]).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  website: z.string().trim().max(200).optional().default(""),
  services: z.array(z.string().max(80)).max(20).optional().default([]),
  budget: z.string().max(80).optional().default(""),
  referral: z.string().max(80).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  newsletter: z.boolean().optional().default(false),
  source: z.string().max(80).optional().default(""),
  /** Camp trampa: les persones no l'omplen, els robots sí. */
  company_url: z.string().max(2000).optional().default(""),
  /** Mil·lisegons des que es va obrir la pàgina fins a enviar */
  ms: z.number().nonnegative().max(1e10).optional(),
})
  .refine((c) => c.email || c.phone.replace(/\D/g, "").length >= 6, { message: "Cal un correu o un telèfon.", path: ["email"] });

type Contact = z.infer<typeof contactSchema>;

const row = (label: string, value: string) =>
  value ? `${label}: ${value}` : null;

const toText = (c: Contact) =>
  [
    row("Nom", `${c.name} ${c.surname}`.trim()),
    row("Empresa", c.company),
    row("Correu", c.email),
    row("Telèfon", c.phone),
    row("Web", c.website),
    c.services.length ? `Serveis d'interès:\n- ${c.services.join("\n- ")}` : null,
    row("Inversió mensual", c.budget),
    row("Com ens ha conegut", c.referral),
    row("Newsletter", c.newsletter ? "Sí" : ""),
    row("Formulari", c.source),
    c.message ? `\nMissatge:\n${c.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

export const POST = handle(async (req) => {
  if (!origenValid(req.headers)) {
    throw new ApiError(403, "forbidden", "Enviament no permès.");
  }
  const cos = await req.text();
  if (cos.length > MIDA_MAXIMA) {
    throw new ApiError(413, "too_large", "El missatge és massa llarg.");
  }
  const input = contactSchema.parse(JSON.parse(cos));
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";

  // Robot: li diem que s'ha enviat (perquè no ho torni a provar) però no fem res
  const sospita = analitzaContingut(input);
  const motiuRobot = input.company_url
    ? "camp trampa"
    : input.ms === undefined || input.ms < TEMPS_MINIM_MS
      ? "massa ràpid"
      : sospita.punts >= LLINDAR_SPAM
        ? sospita.motius.join(", ")
        : null;
  if (motiuRobot) {
    console.warn(`[api/contact] spam descartat · ${ip} · ${input.email} · ${motiuRobot}`);
    return { sent: true, ref: crypto.randomUUID().slice(0, 8) };
  }

  const contacte = input.email || input.phone.replace(/\D/g, "");
  if (limitSuperat(ip, contacte)) {
    console.warn(`[api/contact] límit superat · ${ip} · ${contacte}`);
    throw new ApiError(429, "too_many", "Massa enviaments seguits. Torna-ho a provar més tard o truca'ns.");
  }

  const env = getServerEnv();
  const text = toText(input);
  const ref = crypto.randomUUID().slice(0, 8);
  // Registre de la sol·licitud als logs del servidor (Hostinger → Registros de tiempo de ejecución)
  console.info(`[api/contact] sol·licitud ${ref} · ${input.source || "web"} · ${contacte}`);

  // Desa la sol·licitud al panell (CRM). Si falla, el correu s'envia igualment.
  let desada = false;
  if (dbConfigurada()) {
    try {
      await creaLead({
        tipus: /pde/i.test(input.source) ? "ajuts" : "altres",
        empresa: input.company,
        contacte: `${input.name} ${input.surname}`.trim(),
        email: input.email,
        telefon: input.phone,
        web: input.website,
        serveis: input.services.join(", ").slice(0, 500),
        canal: input.referral,
        origen: input.source || "Web",
        estat: "nou",
        missatge: [input.message, input.budget ? `Inversió mensual: ${input.budget}` : ""].filter(Boolean).join("\n\n") || null,
      });
      desada = true;
    } catch (error) {
      console.error(`[api/contact] sol·licitud ${ref} no desada al panell:`, error);
    }
  }

  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
    const port = env.SMTP_PORT ?? 465;
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
    try {
      await transport.sendMail({
        from: `"Web Altitud Digital" <${env.SMTP_FROM ?? env.SMTP_USER}>`,
        to: env.CONTACT_TO ?? "marti.mercade@altitudigital.com",
        // Sense correu no hi ha a qui respondre: cal trucar-li
        ...(input.email && { replyTo: { name: `${input.name} ${input.surname}`.trim(), address: input.email } }),
        subject: (input.subject || `Nova sol·licitud de ${input.name} ${input.surname}`.trim()).replace(/[\r\n]+/g, " "),
        text,
        html: `<pre style="font-family:inherit;font-size:14px;line-height:1.6">${escape(text)}</pre>`,
      });
    } catch (error) {
      console.error(`[api/contact] sol·licitud ${ref} NO enviada:`, error);
      throw new ApiError(502, "send_failed", "No s'ha pogut enviar el missatge.");
    }
    console.info(`[api/contact] sol·licitud ${ref} enviada`);
    return { sent: true, ref };
  }

  if (env.CONTACT_ENDPOINT) {
    const upstream = await fetch(env.CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, text }),
    });
    if (!upstream.ok) {
      throw new ApiError(502, "upstream_error", "No s'ha pogut enviar el missatge.");
    }
    return { sent: true };
  }

  if (desada) return { sent: true, ref };
  throw new ApiError(503, "not_configured", "L'enviament de correu no està configurat.");
});
