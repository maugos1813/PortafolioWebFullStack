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

// Núcleo: lo que uso a diario, destacado arriba. El resto de `groups` va en "También he usado".
const core = [
  ["React", SiReact, "#61DAFB", "Frontend"],
  ["TypeScript", SiTypescript, "#3178C6", { es: "Lenguaje", en: "Language", it: "Linguaggio" }],
  ["Node.js", SiNodedotjs, "#5FA04E", "Backend"],
  ["PostgreSQL", SiPostgresql, "#4169E1", { es: "Base de datos", en: "Database", it: "Database" }],
  ["Capacitor", SiCapacitor, "#119EFF", { es: "Apps Android / iOS", en: "Android / iOS apps", it: "App Android / iOS" }],
  ["Tailwind CSS", SiTailwindcss, "#06B6D4", { es: "Estilos", en: "Styling", it: "Stile" }],
  ["Prisma", SiPrisma, undefined, "ORM"],
  ["Docker", SiDocker, "#2496ED", { es: "Despliegue", en: "Deployment", it: "Rilascio" }],
];
const coreNames = new Set(core.map(([name]) => name));

export function Stack() {
  const { t, tr } = useLang();
  return (
    <Section id="stack" title={t("stack.title")} subtitle={t("stack.subtitle")}>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-5">
        {t("stack.core")}
      </h3>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {core.map((item, i) => {
          const [name, Icon, color, area] = item;
          return (
            <li key={name}>
              <FadeIn delay={i * 0.03} className="h-full flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4">
                <Icon
                  aria-hidden
                  className="shrink-0 text-3xl text-neutral-800 dark:text-neutral-200"
                  style={color ? { color } : undefined}
                />
                <span className="min-w-0">
                  <span className="block font-semibold text-neutral-900 dark:text-neutral-100">{name}</span>
                  <span className="block text-xs text-neutral-500 dark:text-neutral-400">{tr(area)}</span>
                </span>
              </FadeIn>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-14 text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-5">
        {t("stack.also")}
      </h3>
      <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
        {groups.map((g, i) => {
          const rest = g.items.filter((item) => !coreNames.has(item[0]));
          if (!rest.length) return null;
          return (
            <div key={i}>
              <dt className="font-medium text-neutral-900 dark:text-neutral-100 mb-1.5">{tr(g.title)}</dt>
              <dd className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {rest.map((item) => tr(item[0])).join(" · ")}
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
