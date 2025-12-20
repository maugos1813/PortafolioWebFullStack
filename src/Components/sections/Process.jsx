import { useState } from "react";
import { FadeIn } from "../UI/FadeIn";
import { FaSearch, FaPencilAlt, FaCode, FaBug, FaRocket } from "react-icons/fa";

const steps = [
  { title: "Análisis", icon: <FaSearch /> },
  { title: "Diseño", icon: <FaPencilAlt /> },
  { title: "Desarrollo", icon: <FaCode /> },
  { title: "Testing", icon: <FaBug /> },
  { title: "Deploy", icon: <FaRocket /> },
];

export function Process() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <FadeIn delay={0.3}>
      <section className="py-24 border-t border-neutral-200 dark:border-neutral-800 transition-colors">
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-neutral-900 dark:text-neutral-100 text-center transition-colors">
          Proceso de trabajo
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 md:px-0 gap-12 relative">

          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={0.1 * index}>
              <div
                className="flex flex-col items-center md:items-start relative group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onMouseMove={handleMouseMove}
              >
                {/* Línea horizontal */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-full w-24 h-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></div>
                )}

                {/* Icono dentro de círculo glass */}
                <div
                  className={`w-20 h-20 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-md flex items-center justify-center shadow-lg transition-all duration-300 relative`}
                  style={{
                    boxShadow:
                      hoveredIndex === index
                        ? "0 0 30px 5px rgba(66, 153, 225, 0.6), 0 0 60px 10px rgba(66, 153, 225, 0.4)"
                        : "0 0 10px rgba(0,0,0,0.1)",
                  }}
                >
                  {step.icon}
                  {/* Glow siguiendo el cursor */}
                  {hoveredIndex === index && (
                    <span
                      className="absolute w-32 h-32 rounded-full pointer-events-none"
                      style={{
                        top: cursorPos.y - 16,
                        left: cursorPos.x - 16,
                        background:
                          "radial-gradient(circle, rgba(66,153,225,0.4) 0%, rgba(66,153,225,0) 60%)",
                        filter: "blur(20px)",
                        transition: "top 0.05s, left 0.05s",
                      }}
                    />
                  )}
                </div>

                {/* Título */}
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100 text-center md:text-left mt-4">
                  {step.title}
                </h3>
              </div>
            </FadeIn>
          ))}

        </div>
      </section>
    </FadeIn>
  );
}
