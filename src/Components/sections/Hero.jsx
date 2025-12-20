import { FadeIn } from "../UI/FadeIn";
import { Button } from "../UI/Button";

export function Hero() {
  return (
    <section className="h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 text-center md:text-left gap-12 mb-24">
      <div className="flex-1 flex flex-col justify-center gap-6">
        <FadeIn delay={0.1}>
          <h1 className="pt-24 text-5xl md:text-6xl font-semibold text-neutral-900 dark:text-neutral-200 transition-colors">
            Full Stack Web Developer
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl transition-colors">
            Desarrollo aplicaciones web modernas, rápidas y escalables con foco en
            experiencia de usuario y arquitectura limpia.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver proyectos
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contactar
            </Button>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.6}>
        <div className="flex-1 flex justify-center md:justify-end mt-[30%]">
          <img
            src="/maugosphoto1.jpg"
            alt="Mi foto"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg"
          />
        </div>
      </FadeIn>
    </section>
  );
}
