import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/lib/i18n-server";
import { TalkiLogo } from "@/components/landing/talki-logo";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Talki · Terms and conditions" };

type Section = { title: string; body: string[] };

/** SB2-01-A: términos de servicio y tratamiento de datos de voz. */
const CONTENT: Record<"en" | "es-419", { title: string; updated: string; back: string; sections: Section[] }> = {
  en: {
    title: "Terms and conditions",
    updated: "Last updated: December 4, 2026",
    back: "Back to Talki",
    sections: [
      {
        title: "1. What Talki is",
        body: [
          "Talki is a public speaking practice service for university students, developed by Thropic as an academic project at UPC. It records your voice during a practice, analyzes it and gives you feedback on pace, filler words and fluency.",
          "Talki is a practice aid. It does not grade you, replace your teachers or guarantee results in an evaluation.",
        ],
      },
      {
        title: "2. Your account",
        body: [
          "You must give a real email and keep your password private. You are responsible for what is done with your account.",
          "Do not use Talki to record other people without their consent, or to upload content that is illegal or offensive.",
        ],
      },
      {
        title: "3. Voice data",
        body: [
          "Your voice is personal data. Talki only processes it after you accept the voice consent, which is versioned and recorded with its date.",
          "Audio is used to transcribe and analyze your practice and to generate your report. It is not sold or used to train third-party models.",
          "The live conversation is processed by Google Gemini through a temporary token; the provider key never reaches your browser.",
          "You can download your data and withdraw your voice consent at any time in “My data and privacy”. Full account deletion across all services is on the roadmap.",
        ],
      },
      {
        title: "4. Security",
        body: [
          "Each service validates your session token and only returns your own sessions, reports, progress and streaks. Communication uses HTTPS.",
        ],
      },
      {
        title: "5. Ethical principles",
        body: [
          "Talki follows the ACM/IEEE Software Engineering Code of Ethics: act in the public interest, protect the privacy of users and be honest about what the product can and cannot do.",
          "It also follows the Code of Ethics of the Colegio de Ingenieros del Perú (CIP): professional responsibility, truthfulness in reports and respect for the rights of the people the work affects.",
        ],
      },
      {
        title: "6. Changes and contact",
        body: [
          "If these terms change, we will show the new version in the app and ask for your consent again when the change affects your voice data.",
          "Questions: through the Thropic team at UPC, course 1ASI0728.",
        ],
      },
    ],
  },
  "es-419": {
    title: "Términos y condiciones",
    updated: "Última actualización: 4 de diciembre de 2026",
    back: "Volver a Talki",
    sections: [
      {
        title: "1. Qué es Talki",
        body: [
          "Talki es un servicio para practicar oratoria dirigido a estudiantes universitarios, desarrollado por Thropic como proyecto académico en la UPC. Graba tu voz durante una práctica, la analiza y te da feedback sobre ritmo, muletillas y fluidez.",
          "Talki es un apoyo para practicar. No te califica, no reemplaza a tus docentes ni garantiza resultados en una evaluación.",
        ],
      },
      {
        title: "2. Tu cuenta",
        body: [
          "Debes registrar un correo real y mantener tu contraseña en privado. Eres responsable de lo que se haga con tu cuenta.",
          "No uses Talki para grabar a otras personas sin su consentimiento ni para subir contenido ilegal u ofensivo.",
        ],
      },
      {
        title: "3. Datos de voz",
        body: [
          "Tu voz es un dato personal. Talki solo la procesa después de que aceptas el consentimiento de voz, que tiene versión y se registra con su fecha.",
          "El audio se usa para transcribir y analizar tu práctica y generar tu reporte. No se vende ni se usa para entrenar modelos de terceros.",
          "La conversación en vivo la procesa Google Gemini mediante un token temporal; la clave del proveedor nunca llega a tu navegador.",
          "Puedes descargar tus datos y retirar tu consentimiento de voz cuando quieras en «Mis datos y privacidad». La eliminación completa de la cuenta en todos los servicios está en la hoja de ruta.",
        ],
      },
      {
        title: "4. Seguridad",
        body: [
          "Cada servicio valida tu token de sesión y solo devuelve tus propias sesiones, reportes, progreso y rachas. La comunicación usa HTTPS.",
        ],
      },
      {
        title: "5. Principios éticos",
        body: [
          "Talki sigue el Código de Ética de Ingeniería de Software de ACM/IEEE: actuar en favor del interés público, proteger la privacidad de los usuarios y ser honestos sobre lo que el producto puede y no puede hacer.",
          "También sigue el Código de Ética del Colegio de Ingenieros del Perú (CIP): responsabilidad profesional, veracidad en los informes y respeto a los derechos de las personas a quienes afecta el trabajo.",
        ],
      },
      {
        title: "6. Cambios y contacto",
        body: [
          "Si estos términos cambian, mostraremos la nueva versión en la aplicación y pediremos de nuevo tu consentimiento cuando el cambio afecte tus datos de voz.",
          "Consultas: a través del equipo Thropic en la UPC, curso 1ASI0728.",
        ],
      },
    ],
  },
};

export default async function TermsPage() {
  const locale = await getLocale();
  const c = CONTENT[locale];
  return (
    <div className="min-h-screen bg-background">
      <main id="main" className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <TalkiLogo size={24} /> {c.back}
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight">{c.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{c.updated}</p>
        {c.sections.map((s) => (
          <section key={s.title} className="mt-8" aria-labelledby={s.title}>
            <h2 id={s.title} className="text-xl font-semibold">{s.title}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>
            ))}
          </section>
        ))}
      </main>
      <SiteFooter className="border-t py-8" />
    </div>
  );
}
