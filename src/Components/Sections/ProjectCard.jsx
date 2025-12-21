import { useState, useEffect } from "react";
import { FadeIn } from "../UI/FadeIn";

export function ProjectCard({ title, description, stack, image, demoLink, repoLink }) {
  const [modalOpen, setModalOpen] = useState(false);

  // Cerrar modal con Esc
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <FadeIn delay={0.3}>
        <div className="
          flex flex-col
          rounded-3xl border
          overflow-hidden
          bg-white dark:bg-black
          border-neutral-200 dark:border-neutral-800
          shadow-sm dark:shadow-md
          hover:shadow-lg transition-shadow duration-300
        ">
          {/* Imagen del proyecto */}
          {image && (
            <div className="h-48 w-full overflow-hidden rounded-t-3xl cursor-pointer" onClick={() => setModalOpen(true)}>
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          )}

          {/* Contenido */}
          <div className="p-6 flex flex-col flex-1">
            <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-100 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 transition-colors">
              {description}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {Array.isArray(stack)
                ? stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200 rounded-full"
                    >
                      {tech}
                    </span>
                  ))
                : <span className="text-xs text-neutral-500 dark:text-neutral-400">{stack}</span>}
            </div>

            {/* Enlaces opcionales */}
            <div className="flex gap-4 mt-auto">
              {demoLink && (
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Ver Demo
                </a>
              )}
              {repoLink && (
                <a
                  href={repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Ver Código
                </a>
              )}
            </div>
          </div>
        </div>
      </FadeIn>

      {/* MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()} // evita cerrar al hacer click en la imagen
          >
            {/* Botón tipo Apple para cerrar */}
            <button
              className="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-black rounded-full flex items-center justify-center shadow-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>

            <img
              src={image}
              alt={title}
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
