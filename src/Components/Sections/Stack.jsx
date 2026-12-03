import { FadeIn } from "../UI/FadeIn";
import { Section, Chip } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";

const groups = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "React Hook Form", "Recharts", "Google Maps"],
  },
  {
    title: { es: "Móvil", en: "Mobile" },
    items: [
      "Capacitor",
      "Android",
      "iOS",
      { es: "Notificaciones push (Firebase)", en: "Push notifications (Firebase)" },
      { es: "GPS en segundo plano", en: "Background GPS" },
      { es: "Lector QR / códigos de barras", en: "QR / barcode scanning" },
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "Fastify",
      "REST APIs",
      "WebSocket",
      { es: "TCP y protocolos binarios", en: "TCP & binary protocols" },
      "JWT · OAuth",
      "Zod",
      "OpenAPI / Swagger",
    ],
  },
  {
    title: { es: "Bases de datos", en: "Databases" },
    items: ["PostgreSQL", "TimescaleDB", "PostGIS", "Prisma", "Drizzle ORM", "MySQL"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Docker", "Git / GitHub", "Vercel", "Render", "Railway", "Netlify", "Neon", "Cloudflare R2 (S3)"],
  },
  {
    title: { es: "Integraciones e IA", en: "Integrations & AI" },
    items: [
      "Claude API",
      "Telegram Bot API",
      { es: "Email (Resend, IMAP)", en: "Email (Resend, IMAP)" },
      { es: "Generación de PDF y Excel", en: "PDF & Excel generation" },
      { es: "Dispositivos GPS Teltonika", en: "Teltonika GPS devices" },
    ],
  },
];

export function Stack() {
  const { t, tr } = useLang();
  return (
    <Section id="stack" title={t("stack.title")} subtitle={t("stack.subtitle")}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, i) => (
          <FadeIn key={i} delay={i * 0.03}>
            <div className="h-full rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
              <h3 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100">{tr(g.title)}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item, j) => (
                  <Chip key={j}>{tr(item)}</Chip>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
