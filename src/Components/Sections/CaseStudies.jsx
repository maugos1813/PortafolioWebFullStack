import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FadeIn } from "../UI/FadeIn";
import { Section, Chip } from "../UI/Section";
import { ArchitectureFlow } from "../UI/ArchitectureFlow";
import { BrowserFrame, PhoneFrame } from "../UI/Gallery";
import { useLang } from "../../i18n/LanguageContext";
import { caseStudies } from "../../data/projects";

function CaseCard({ project }) {
  const { t, tr } = useLang();
  const cover = project.images?.find((img) => img.kind !== "mobile");
  const phone = project.images?.find((img) => img.kind === "mobile");

  return (
    <FadeIn>
      <article className="grid lg:grid-cols-5 gap-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 bg-white dark:bg-black hover:shadow-lg transition-shadow">
        <div className="lg:col-span-3 flex flex-col gap-4">
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {tr(project.client)}
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {tr(project.name)}
          </h3>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">{tr(project.tagline)}</p>

          <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400 list-disc pl-5">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i}>{tr(h)}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 8).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
            {project.stack.length > 8 && <Chip>+{project.stack.length - 8}</Chip>}
          </div>

          <Link
            to={`/proyectos/${project.slug}`}
            className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-semibold text-neutral-900 dark:text-white hover:gap-2.5 transition-all"
          >
            {t("cases.more")} <FiArrowRight aria-hidden />
          </Link>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 p-5 flex flex-col justify-center">
          {cover ? (
            <Link to={`/proyectos/${project.slug}`} className="relative block pb-6 pr-6 group" aria-label={`${t("cases.more")}: ${tr(project.name)}`}>
              <BrowserFrame className="transition-transform group-hover:-translate-y-0.5">
                <img src={cover.src} alt={`${tr(project.name)}: ${tr(cover.caption)}`} loading="lazy" className="w-full h-auto" />
              </BrowserFrame>
              {phone && (
                <PhoneFrame className="absolute right-0 bottom-0 w-[28%]">
                  <img src={phone.src} alt={`${tr(project.name)}: ${tr(phone.caption)}`} loading="lazy" className="w-full h-auto" />
                </PhoneFrame>
              )}
            </Link>
          ) : (
            <>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500 mb-4">
                {t("case.architecture")}
              </p>
              <ArchitectureFlow steps={project.flow} compact />
            </>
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
        {caseStudies.map((p) => (
          <CaseCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
