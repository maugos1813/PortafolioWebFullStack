import { ProjectCard } from "./ProjectCard";
import { FadeIn } from "../UI/FadeIn";

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 border-t border-neutral-200 dark:border-neutral-800 transition-colors"
    >
      <FadeIn>
        <h2 className="text-3xl font-semibold mb-10 text-neutral-700 dark:text-neutral-100 transition-colors">
          Proyectos
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FadeIn delay={0.1}>
          <ProjectCard
            title="Optimización de rutas con IA"
            description="Sistema inteligente para planificación diaria de rutas."
            stack="React · Node.js · IA"
            image="/maudevicon.png"
          />
        </FadeIn>
        <FadeIn delay={0.2}>
          <ProjectCard
            title="Micro SaaS de gestión"
            description="Plataforma SaaS con pagos y panel administrativo."
            stack="React · Stripe · MySQL"
            image="/maudevicon.png"
          />
        </FadeIn>
      </div>
    </section>
  );
}
