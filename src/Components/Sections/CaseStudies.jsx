import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FadeIn } from "../UI/FadeIn";
import { Section, Chip } from "../UI/Section";
import { ArchitectureFlow } from "../UI/ArchitectureFlow";
import { BrowserFrame, PhoneFrame } from "../UI/Gallery";
import { useLang } from "../../i18n/LanguageContext";
import { caseStudies } from "../../data/projects";

// Tarjeta de caso: captura grande y poco texto. El detalle técnico está en la página del caso.
// En escritorio la imagen alterna de lado para dar ritmo a la lista.
function CaseCard({ project, flip }) {
  const { t, tr } = useLang();
  const cover = project.images?.find((img) => img.kind !== "mobile");
  const phone = project.images?.find((img) => img.kind === "mobile");
  const href = `/proyectos/${project.slug}`;

  return (
    <FadeIn>
      <article className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 bg-white dark:bg-black hover:shadow-lg transition-shadow">
        <div className={`lg:col-span-5 flex flex-col gap-4 ${flip ? "lg:order-2" : ""}`}>
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {tr(project.client)}
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            <Link to={href} className="hover:underline underline-offset-4">{tr(project.name)}</Link>
          </h3>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">{tr(project.tagline)}</p>

          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
            {project.stack.length > 5 && <Chip>+{project.stack.length - 5}</Chip>}
          </div>

          <Link
            to={href}
            className="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-neutral-900 dark:text-white hover:gap-2.5 transition-all"
          >
            {t("cases.more")} <FiArrowRight aria-hidden />
          </Link>
        </div>

        <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
          {cover ? (
            <Link to={href} className="relative block pb-8 pr-8 group" tabIndex={-1} aria-hidden>
              <BrowserFrame className="transition-transform duration-300 group-hover:-translate-y-1">
                <img src={cover.src} alt="" loading="lazy" className="w-full h-auto" />
              </BrowserFrame>
              {phone && (
                <PhoneFrame className="absolute right-0 bottom-0 w-[24%] transition-transform duration-300 group-hover:-translate-y-1.5">
                  <img src={phone.src} alt="" loading="lazy" className="w-full h-auto" />
                </PhoneFrame>
              )}
            </Link>
          ) : (
            <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500 mb-4">
                {t("case.architecture")}
              </p>
              <ArchitectureFlow steps={project.flow} compact />
            </div>
          )}
        </div>
      </article>
    </FadeIn>
  );
}

export function CaseStudies() {
  const { t } = useLang();
  return (
    <Section id="projects" title={t("cases.title")} subtitle={t("cases.subtitle")}>
      <div className="flex flex-col gap-8">
        {caseStudies.map((p, i) => (
          <CaseCard key={p.slug} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
