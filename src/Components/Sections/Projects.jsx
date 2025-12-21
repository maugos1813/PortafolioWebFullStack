import { ProjectCard } from "./ProjectCard";
import { FadeIn } from "../UI/FadeIn";

export function Projects() {
  const projectsData = [
    {
      title: "Web Templates",
      description: "Plataforma para vender plantillas de páginas web organizadas por niveles de complejidad (Nivel 1 a 3), con vista previa, compra y descarga directa.",
      stack: ["React", "Tailwind4"],
      image: "/plantillaservices.png",
      demoLink: "https://maudevtech.netlify.app/#contacto",
      repoLink: "https://github.com/maugos1813/Maudev",
      category: "Frontend",
    },
    {
      title: "Calculadora de Propinas",
      description: "Aplicación web que permite calcular automáticamente la propina y el total a pagar según el monto de la cuenta y el porcentaje seleccionado.",
      stack: ["React", "Tailwind4"],
      image: "/calculadora.png",
      demoLink: "https://calculator-pied-xi.vercel.app/",
      repoLink: "https://github.com/maugos1813/N3PC3-Traumas-Calculator/tree/main",
      category: "Frontend",
    },
    {
      title: "Creador de PDFs",
      description: "Aplicación web que permite crear PDFs grandes de manera rápida y sencilla a partir de imágenes o múltiples PDFs más pequeños. Ideal para consolidar documentos, reportes o álbumes de fotos, con interfaz intuitiva y soporte para arrastrar y soltar archivos, optimizando la organización y exportación de contenido.",
      stack: ["React", "Tailwind4", "IA"],
      image: "/maugospdfs.png",
      demoLink: "https://maugospdf.netlify.app/",
      repoLink: "https://github.com/maugos1813/PDF",
      category: "Frontend",
    },
    {
      title: "Modelado | tienda online",
      description: "Modelado de tienda online para venta de productos.",
      stack: ["HTML", "CSS"],
      image: "/tiendaonline.png",
      demoLink: "",
      repoLink: "",
      category: "Frontend",
    },  
    {
      title: "Próximamente: Maudev SaaS",
      description: "Plataforma SaaS con pagos y panel administrativo.",
      stack: ["React", "Stripe", "MySQL"],
      image: "/maudevicon.png",
      demoLink: "#",
      repoLink: "#",
      category: "Backend",
    },
    {
      title: "Próximamente: Maudev SaaS",
      description: "Plataforma SaaS con pagos y panel administrativo.",
      stack: ["React", "Stripe", "MySQL"],
      image: "/maudevicon.png",
      demoLink: "#",
      repoLink: "#",
      category: "Backend",
    },
  ];

  const frontendProjects = projectsData.filter(p => p.category === "Frontend");
  const backendProjects = projectsData.filter(p => p.category === "Backend");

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

      {/* Sección Frontend */}
      {frontendProjects.length > 0 && (
        <>
          <h3 className="text-2xl font-semibold mb-6 text-neutral-700 dark:text-neutral-100 transition-colors">
            Frontend
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {frontendProjects.map((project) => (
              <ProjectCard
                key={project.title}
                {...project}
              />
            ))}
          </div>
        </>
      )}

      {/* Sección Backend */}
      {backendProjects.length > 0 && (
        <>
          <h3 className="text-2xl font-semibold mb-6 text-neutral-700 dark:text-neutral-100 transition-colors">
            Backend
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {backendProjects.map((project) => (
              <ProjectCard
                key={project.title}
                {...project}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
