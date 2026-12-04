import { ProjectCard } from "./ProjectCard";
import { Section } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";
import { sideProjects } from "../../data/projects";

export function Projects() {
  const { t } = useLang();
  return (
    <Section id="side-projects" title={t("side.title")} subtitle={t("side.subtitle")}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sideProjects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </Section>
  );
}
