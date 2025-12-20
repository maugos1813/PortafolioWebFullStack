import { FadeIn } from "../UI/FadeIn";

export function About() {
  return (
    <section
      id="about"
      className="py-32 border-t border-neutral-200 dark:border-neutral-800 transition-colors"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-20">

        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-neutral-900 dark:text-neutral-100 transition-colors">
            Sobre mí:
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed transition-colors">
            Soy desarrollador web full stack con enfoque en construir productos
            digitales claros, escalables y bien estructurados. Me interesa crear
            soluciones que no solo funcionen, sino que sean mantenibles,
            entendibles y alineadas con objetivos de negocio.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 leading-relaxed transition-colors">
            Valoro el diseño limpio, la buena arquitectura y los procesos simples.
            Prefiero soluciones claras antes que complejas, y siempre busco un
            equilibrio entre experiencia de usuario, rendimiento y calidad de
            código.
          </p>

          <p className="mt-6 font-medium text-neutral-800 dark:text-neutral-200">
            Mi objetivo es construir software que escale bien y envejezca mejor.
          </p>

        </FadeIn>

      </div>
    </section>
  );
}
