import { FadeIn } from "../UI/FadeIn";
import { FaTachometerAlt, FaCode, FaRobot } from "react-icons/fa";

export function AI() {
  return (
    <section
      className="py-32 border-t border-neutral-200 dark:border-neutral-800 transition-colors bg-[url('/matrix.jpeg')] bg-cover bg-center relative rounded-3xl shadow-xl overflow-hidden"
    >
      {/* Overlay para legibilidad */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50"></div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-20 flex flex-col gap-16">

        {/* Título */}
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-12 transition-colors">
            Uso de IA
          </h2>
        </FadeIn>

        {/* Bloque 1 - Optimización */}
        <FadeIn delay={0.1}>
          <div className="flex justify-start">
            <div className="w-full md:w-2/3 p-6 rounded-2xl bg-white/80 dark:bg-black/70 backdrop-blur-sm shadow-md flex items-start gap-4">
              <FaTachometerAlt className="text-blue-500 text-3xl mt-1" />
              <div>
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  Optimización
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                  IA para calcular rutas óptimas y agilizar procesos.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Bloque 2 - Generación de código */}
        <FadeIn delay={0.2}>
          <div className="flex justify-center">
            <div className="w-full md:w-2/3 p-6 rounded-2xl bg-white/80 dark:bg-black/70 backdrop-blur-sm shadow-md flex items-start gap-4">
              <FaCode className="text-green-500 text-3xl mt-1" />
              <div>
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  Generación de código
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                  Refactorización y generación automática de código.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Bloque 3 - Mejora de performance */}
        <FadeIn delay={0.3}>
          <div className="flex justify-end">
            <div className="w-full md:w-2/3 p-6 rounded-2xl bg-white/80 dark:bg-black/70 backdrop-blur-sm shadow-md flex items-start gap-4">
              <FaRobot className="text-purple-500 text-3xl mt-1" />
              <div>
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  Mejora de performance
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                  IA para optimizar velocidad, eficiencia y resultados.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
