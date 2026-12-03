import { useState, useEffect } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { FadeIn } from "../UI/FadeIn";
import { Chip } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";

export function ProjectCard({ title, description, stack, image, demoLink, repoLink }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { t, tr } = useLang();
  const name = tr(title);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e) => e.key === "Escape" && setModalOpen(false);
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalOpen]);

  return (
    <>
      <FadeIn className="h-full">
        <div className="h-full flex flex-col rounded-3xl border overflow-hidden bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-shadow">
          {image && (
            <button
              type="button"
              className="h-44 w-full overflow-hidden cursor-zoom-in"
              onClick={() => setModalOpen(true)}
              aria-label={name}
            >
              <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105" />
            </button>
          )}

          <div className="p-6 flex flex-col flex-1">
            <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-100">{name}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">{tr(description)}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {stack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>

            <div className="flex gap-5 mt-auto text-sm font-medium">
              {demoLink && (
                <a href={demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                  <FiExternalLink aria-hidden /> {t("side.demo")}
                </a>
              )}
              {repoLink && (
                <a href={repoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                  <FiGithub aria-hidden /> {t("side.code")}
                </a>
              )}
            </div>
          </div>
        </div>
      </FadeIn>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={name}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute top-3 right-3 w-10 h-10 bg-white dark:bg-black text-neutral-900 dark:text-white rounded-full flex items-center justify-center shadow-md"
              onClick={() => setModalOpen(false)}
              aria-label={t("close")}
            >
              ×
            </button>
            <img src={image} alt={name} className="w-full h-auto rounded-2xl" />
          </div>
        </div>
      )}
    </>
  );
}
