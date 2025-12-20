import { FadeIn } from "../UI/FadeIn";

export function ProjectCard({ title, description, stack, image }) {
  return (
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
          <div className="h-48 w-full overflow-hidden rounded-t-3xl">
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
          <span className="text-xs text-neutral-500 dark:text-neutral-400 transition-colors">
            {stack}
          </span>
        </div>
      </div>
    </FadeIn>
  );
}
