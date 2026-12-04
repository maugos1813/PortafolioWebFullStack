import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload, FiMapPin } from "react-icons/fi";
import { Button } from "../UI/Button";
import { useLang } from "../../i18n/LanguageContext";
import { profile } from "../../data/profile";
import { asset } from "../../lib/asset";

// Sin animación de entrada: lo primero que ve quien recluta debe estar visible al instante.
export function Hero() {
  const { t, tr } = useLang();
  const cv = asset(tr(profile.cv));
  const proofs = ["hero.proof.1", "hero.proof.2", "hero.proof.3"];

  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-12 pt-28 pb-16 md:pt-40 md:pb-24">
      <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 font-medium text-emerald-800 dark:text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t("hero.available")}
          </span>
          <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
            <FiMapPin aria-hidden /> {tr(profile.location)}
          </span>
        </div>

        <div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {profile.name}
          </h1>
          <p className="mt-3 text-2xl md:text-3xl font-medium text-neutral-500 dark:text-neutral-400">
            {tr(profile.role)}
          </p>
        </div>

        <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
          {t("hero.pitch")}
        </p>

        <ul className="flex flex-wrap gap-2 justify-center md:justify-start">
          {proofs.map((k) => (
            <li
              key={k}
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
            >
              {t(k)}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start items-center">
          <Button href="#projects">{t("hero.cta.projects")}</Button>
          {cv ? (
            <Button href={cv} variant="secondary" download>
              <FiDownload aria-hidden /> {t("hero.cta.cv")}
            </Button>
          ) : (
            <Button href="#contact" variant="secondary">
              {t("hero.cta.contact")}
            </Button>
          )}
          <div className="flex gap-3 text-2xl text-neutral-600 dark:text-neutral-300 sm:ml-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-neutral-900 dark:hover:text-white">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-neutral-900 dark:hover:text-white">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="flex-shrink-0">
        <img
          src={profile.photo}
          alt={t("hero.photoAlt")}
          width="288"
          height="288"
          className="w-48 h-48 md:w-72 md:h-72 rounded-full object-cover shadow-lg ring-4 ring-white dark:ring-neutral-900"
        />
      </div>
    </section>
  );
}
