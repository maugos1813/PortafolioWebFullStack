import { FadeIn } from "./FadeIn";

export function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`py-24 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-16 ${className}`}>
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed">{subtitle}</p>
        )}
      </FadeIn>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Chip({ children }) {
  return (
    <span className="text-xs px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">
      {children}
    </span>
  );
}
