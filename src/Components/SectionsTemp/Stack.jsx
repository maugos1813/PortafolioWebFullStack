import { FadeIn } from "../UI/FadeIn";
import { FaReact, FaNodeJs, FaGitAlt, FaDocker } from "react-icons/fa";
import {
  SiVite,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiGithub,
} from "react-icons/si";

export function Stack() {
  return (
    <section
      id="stack"
      className="py-32 border-t border-neutral-200 dark:border-neutral-800 transition-colors"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-20">

        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-neutral-900 dark:text-neutral-100">
            Stack tecnológico
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">

          {/* Frontend */}
          <FadeIn delay={0.1}>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
              <h3 className="font-medium mb-4 text-neutral-900 dark:text-neutral-100">
                Frontend
              </h3>
              <ul className="space-y-3 text-neutral-600 dark:text-neutral-400">
                <li className="flex justify-between items-center">
                  <span>React</span>
                  <FaReact className="text-sky-500" />
                </li>
                <li className="flex justify-between items-center">
                  <span>Vite</span>
                  <SiVite className="text-purple-500" />
                </li>
                <li className="flex justify-between items-center">
                  <span>Tailwind CSS v4</span>
                  <SiTailwindcss className="text-cyan-500" />
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Backend */}
          <FadeIn delay={0.2}>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
              <h3 className="font-medium mb-4 text-neutral-900 dark:text-neutral-100">
                Backend
              </h3>
              <ul className="space-y-3 text-neutral-600 dark:text-neutral-400">
                <li className="flex justify-between items-center">
                  <span>Node.js</span>
                  <FaNodeJs className="text-green-500" />
                </li>
                <li className="flex justify-between items-center">
                  <span>Express</span>
                  <SiExpress className="text-neutral-800 dark:text-neutral-200" />
                </li>
                <li className="flex justify-between items-center">
                  <span>MySQL</span>
                  <SiMysql className="text-blue-600" />
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Tools */}
          <FadeIn delay={0.3}>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
              <h3 className="font-medium mb-4 text-neutral-900 dark:text-neutral-100">
                Tools
              </h3>
              <ul className="space-y-3 text-neutral-600 dark:text-neutral-400">
                <li className="flex justify-between items-center">
                  <span>Git</span>
                  <FaGitAlt className="text-orange-500" />
                </li>
                <li className="flex justify-between items-center">
                  <span>Docker</span>
                  <FaDocker className="text-blue-500" />
                </li>
                <li className="flex justify-between items-center">
                  <span>CI / CD</span>
                  <SiGithub className="text-neutral-900 dark:text-neutral-200" />
                </li>
              </ul>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
