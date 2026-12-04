import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { Layout } from "../Components/Layout/Layout";
import { ArchitectureFlow } from "../Components/UI/ArchitectureFlow";
import { Chip } from "../Components/UI/Section";
import { Gallery } from "../Components/UI/Gallery";
import { useLang } from "../i18n/LanguageContext";
import { caseStudies } from "../data/projects";
import { profile } from "../data/profile";

function Block({ title, children }) {
  return (
    <section className="mt-14">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, tr } = useLang();
  const index = caseStudies.findIndex((p) => p.slug === slug);
  const project = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const projectName = project ? tr(project.name) : "";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (projectName) document.title = `${projectName} · ${profile.name}`;
    return () => {
      document.title = `${profile.name} · Full Stack Developer`;
    };
  }, [projectName]);

  if (!project) {
    return (
      <Layout>
        <div className="pt-40 pb-24 text-center">
          <p className="mb-6">{t("case.notFound")}</p>
          <Link to="/#projects" className="underline">{t("case.back")}</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="max-w-3xl mx-auto pt-32 pb-24">
        <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
          <FiArrowLeft aria-hidden /> {t("case.back")}
        </Link>

        <p className="mt-10 text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          {tr(project.client)}
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          {projectName}
        </h1>
        <p className="mt-4 text-xl text-neutral-600 dark:text-neutral-300">{tr(project.tagline)}</p>

        {project.links && (
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-4 py-2 hover:opacity-90">
                <FiExternalLink aria-hidden /> {t("case.live")}
              </a>
            )}
            {project.links.repo && (
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 px-4 py-2 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900">
                <FiGithub aria-hidden /> {t("case.code")}
              </a>
            )}
          </div>
        )}

        <Block title={t("case.role")}>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{tr(project.role)}</p>
        </Block>

        <Block title={t("case.problem")}>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{tr(project.problem)}</p>
        </Block>

        <Block title={t("case.solution")}>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{tr(project.solution)}</p>
        </Block>

        {project.images.length > 0 && (
          <Block title={t("case.screens")}>
            <p className="-mt-2 mb-8 text-sm text-neutral-500 dark:text-neutral-400">{project.screensNote ? tr(project.screensNote) : t("case.demoData")}</p>
            <Gallery images={project.images} name={projectName} />
          </Block>
        )}

        <Block title={t("case.architecture")}>
          <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 p-5">
            <ArchitectureFlow steps={project.flow} />
          </div>
        </Block>

        <Block title={t("case.highlights")}>
          <ul className="space-y-3 text-neutral-700 dark:text-neutral-300 list-disc pl-5 leading-relaxed">
            {project.highlights.map((h, i) => (
              <li key={i}>{tr(h)}</li>
            ))}
          </ul>
        </Block>

        {project.metrics.length > 0 && (
          <Block title={t("case.results")}>
            <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.metrics.map((m, i) => (
                <div key={i} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4">
                  <dt className="text-sm text-neutral-500">{tr(m.label)}</dt>
                  <dd className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        <Block title={t("case.stack")}>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Block>

        {next && next.slug !== project.slug && (
          <Link
            to={`/proyectos/${next.slug}`}
            className="mt-20 flex items-center justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 hover:shadow-md transition-shadow"
          >
            <span>
              <span className="block text-sm text-neutral-500">{t("case.next")}</span>
              <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{tr(next.name)}</span>
            </span>
            <FiArrowRight aria-hidden />
          </Link>
        )}
      </article>
    </Layout>
  );
}
