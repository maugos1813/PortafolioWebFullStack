import {
  SiReact, SiTypescript, SiJavascript, SiNextdotjs, SiVite, SiTailwindcss, SiShadcnui, SiReactrouter, SiReacthookform,
  SiGooglemaps, SiCapacitor, SiAndroid, SiApple, SiFirebase, SiNodedotjs, SiExpress, SiFastify, SiJsonwebtokens, SiZod,
  SiSwagger, SiPostgresql, SiTimescale, SiPrisma, SiDrizzle, SiMysql, SiDocker, SiGithub, SiVercel, SiRender, SiRailway,
  SiNetlify, SiCloudflare, SiClaude, SiTelegram,
} from "react-icons/si";
import { TbApi, TbPlugConnected, TbBinary, TbWorld, TbGps, TbQrcode, TbChartBar, TbDatabase, TbFileTypePdf } from "react-icons/tb";
import { FiMail, FiRadio } from "react-icons/fi";
import { FadeIn } from "../UI/FadeIn";
import { Section } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";

// Cada tecnologia: [nombre, icono, color]. Sin color = usa el del texto (marcas en blanco/negro).
const groups = [
  {
    title: "Frontend",
    items: [
      ["React", SiReact, "#61DAFB"],
      ["TypeScript", SiTypescript, "#3178C6"],
      ["JavaScript", SiJavascript, "#F7DF1E"],
      ["Next.js", SiNextdotjs],
      ["Vite", SiVite, "#646CFF"],
      ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
      ["shadcn/ui", SiShadcnui],
      ["React Router", SiReactrouter, "#CA4245"],
      ["React Hook Form", SiReacthookform, "#EC5990"],
      ["Recharts", TbChartBar, "#22B5BF"],
      ["Google Maps", SiGooglemaps, "#4285F4"],
    ],
  },
  {
    title: { es: "Móvil", en: "Mobile", it: "Mobile" },
    items: [
      ["Capacitor", SiCapacitor, "#119EFF"],
      ["Android", SiAndroid, "#3DDC84"],
      ["iOS", SiApple],
      [{ es: "Notificaciones push (Firebase)", en: "Push notifications (Firebase)", it: "Notifiche push (Firebase)" }, SiFirebase, "#FFCA28"],
      [{ es: "GPS en segundo plano", en: "Background GPS", it: "GPS in background" }, TbGps, "#10B981"],
      [{ es: "Lector QR / códigos de barras", en: "QR / barcode scanning", it: "Lettura QR / codici a barre" }, TbQrcode],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", SiNodedotjs, "#5FA04E"],
      ["Express", SiExpress],
      ["Fastify", SiFastify],
      ["REST APIs", TbApi, "#6366F1"],
      ["WebSocket", TbPlugConnected, "#8B5CF6"],
      [{ es: "TCP y protocolos binarios", en: "TCP & binary protocols", it: "TCP e protocolli binari" }, TbBinary, "#F97316"],
      ["JWT · OAuth", SiJsonwebtokens, "#D63AFF"],
      ["Zod", SiZod, "#3E67B1"],
      ["OpenAPI / Swagger", SiSwagger, "#85EA2D"],
    ],
  },
  {
    title: { es: "Bases de datos", en: "Databases", it: "Database" },
    items: [
      ["PostgreSQL", SiPostgresql, "#4169E1"],
      ["TimescaleDB", SiTimescale, "#FDB515"],
      ["PostGIS", TbWorld, "#2E7D32"],
      ["Prisma", SiPrisma],
      ["Drizzle ORM", SiDrizzle, "#9FCC2E"],
      ["MySQL", SiMysql, "#4479A1"],
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      ["Docker", SiDocker, "#2496ED"],
      ["Git / GitHub", SiGithub],
      ["Vercel", SiVercel],
      ["Render", SiRender],
      ["Railway", SiRailway],
      ["Netlify", SiNetlify, "#00C7B7"],
      ["Neon", TbDatabase, "#00E599"],
      ["Cloudflare R2 (S3)", SiCloudflare, "#F38020"],
    ],
  },
  {
    title: { es: "Integraciones e IA", en: "Integrations & AI", it: "Integrazioni e IA" },
    items: [
      ["Claude API", SiClaude, "#D97757"],
      ["Telegram Bot API", SiTelegram, "#26A5E4"],
      ["Email (Resend, IMAP)", FiMail, "#EF4444"],
      [{ es: "Generación de PDF y Excel", en: "PDF & Excel generation", it: "Generazione PDF ed Excel" }, TbFileTypePdf, "#DC2626"],
      [{ es: "Dispositivos GPS Teltonika", en: "Teltonika GPS devices", it: "Dispositivi GPS Teltonika" }, FiRadio, "#0EA5E9"],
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
              <ul className="space-y-2.5">
                {g.items.map((item, j) => {
                  const [label, Icon, color] = item;
                  return (
                  <li key={j} className="flex items-center gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                    <Icon
                      aria-hidden
                      className="shrink-0 text-lg text-neutral-800 dark:text-neutral-200"
                      style={color ? { color } : undefined}
                    />
                    <span>{tr(label)}</span>
                  </li>
                  );
                })}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
