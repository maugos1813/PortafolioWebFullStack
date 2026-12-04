import { FiExternalLink, FiGithub } from "react-icons/fi";
import { FadeIn } from "../UI/FadeIn";
import { Section, Chip } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";
import { sideProjects } from "../../data/projects";

// Proyectos personales en lista compacta, sin capturas: el protagonismo es de los proyectos en producción.
export function Projects() {
  const { t, tr } = useLang();
  return (
    <Section id="side-projects" title={t("side.title")} subtitle={t("side.subtitle")}>
      <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
        {sideProjects.map((p, i) => (
          <li key={i}>
            <FadeIn className="py-6 grid md:grid-cols-12 gap-3 md:gap-8 items-start">
              <h3 className="md:col-span-3 font-semibold text-neutral-900 dark:text-neutral-100">{tr(p.title)}</h3>
              <div className="md:col-span-6">
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{tr(p.description)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </div>
              <div className="md:col-span-3 flex gap-5 md:justify-end text-sm font-medium">
                {p.demoLink && (
                  <a href={p.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                    <FiExternalLink aria-hidden /> {t("side.demo")}
                  </a>
                )}
                {p.repoLink && (
                  <a href={p.repoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                    <FiGithub aria-hidden /> {t("side.code")}
                  </a>
                )}
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
