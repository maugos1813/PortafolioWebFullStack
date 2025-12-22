import { ProjectCard } from "./ProjectCard";
import { FadeIn } from "../UI/FadeIn";

export function Projects() {
  const projectsData = [
    {
      "title": "Web Templates",
      "description": "Plataforma web para la venta de plantillas de sitios, organizadas por niveles de complejidad (1 a 3). Permite vista previa en tiempo real, compra segura y descarga inmediata. Desplegada en Netlify para acceso instantáneo desde cualquier navegador.",
      "stack": ["React", "Tailwind CSS", "JavaScript (ES6+)", "React Router"],
      "image": "/plantillaservices.png",
      "demoLink": "https://maudevtech.netlify.app/",
      "repoLink": "https://github.com/maugos1813/Maudev",
      "category": "Frontend"
    },    
    {
      "title": "Tip Calculator App",
      "description": "Web application that calculates tips and total amounts automatically based on the bill and selected percentage. Built with modular React components, responsive design, and clean state management for an optimal user experience.",
      "stack": [
        "React",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "ESLint"
      ],
      "image": "/calculadora.png",
      "demoLink": "https://calculator-pied-xi.vercel.app/",
      "repoLink": "https://github.com/maugos1813/N3PC3-Traumas-Calculator/tree/main",
      "category": "Frontend"
    },    
    {
      title: "Creador de PDFs",
      description: "Aplicación web que permite crear PDFs grandes de manera rápida y sencilla a partir de imágenes o múltiples PDFs más pequeños. Ideal para consolidar documentos, reportes o álbumes de fotos, con interfaz intuitiva y soporte para arrastrar y soltar archivos, optimizando la organización y exportación de contenido.",
      stack: ["React", "Tailwind CSS", "IA"],
      image: "/maugospdfs.png",
      demoLink: "https://maugospdf.netlify.app/",
      repoLink: "https://github.com/maugos1813/PDF",
      category: "Frontend",
    },
    {
      "title": "Modelado | Tienda Online",
      "description": "Diseño y prototipo de una tienda online funcional, incluyendo la estructura de productos y navegación. Enfocado en experiencia de usuario y presentación visual clara.",
      "stack": ["HTML", "CSS", "Responsive Design"],
      "image": "/tiendaonline.png",
      "demoLink": "",
      "repoLink": "",
      "category": "Frontend"
    },    
    {
      "title": "User Management API",
      "description": "REST API para gestionar usuarios con registro, login, roles (user/admin), actualización parcial o completa, eliminación y documentación interactiva con Swagger. Seguridad con JWT y rutas protegidas, lista para integrarse con cualquier frontend.",
      "stack": [
        "Node.js",
        "Express",
        "MySQL",
        "JWT",
        "Bcrypt",
        "Swagger",
        "CORS",
        "Morgan",
        "Dotenv"
      ],
      "image": "/swagger.png",
      "demoLink": "https://auth-roles-api-production.up.railway.app/api/docs/",
      "repoLink": "https://github.com/maugos1813/auth-roles-api.git",
      "category": "Backend"
    },    
    {
      title: "Próximamente: Maudev SaaS",
      description: "Plataforma SaaS con pagos y panel administrativo.",
      stack: ["React", "Stripe", "MySQL"],
      image: "/maudevicon.png",
      demoLink: "",
      repoLink: "",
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
