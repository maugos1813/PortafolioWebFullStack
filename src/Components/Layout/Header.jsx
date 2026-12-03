import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { DarkModeToggle } from "../UI/DarkModeToggle";
import { useLang } from "../../i18n/LanguageContext";
import { profile } from "../../data/profile";
import { asset } from "../../lib/asset";

const links = [
  { href: "#projects", key: "nav.projects" },
  { href: "#stack", key: "nav.stack" },
  { href: "#about", key: "nav.about" },
  { href: "#contact", key: "nav.contact" },
];

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "es" ? "en" : "es")}
      className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
      aria-label={t("lang.switch")}
      title={t("lang.switch")}
    >
      {lang === "es" ? "EN" : "ES"}
    </button>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLang();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={asset("/maudevicon.webp")}
            alt=""
            className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
          />
          <span className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {profile.name}
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 text-sm text-neutral-600 dark:text-neutral-400">
          {links.map((l) => (
            <a key={l.key} href={import.meta.env.BASE_URL + l.href} className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch />
          <DarkModeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-700 dark:text-neutral-300"
            aria-label={t("menu.toggle")}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col items-center gap-4 py-6 bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
          {links.map((l) => (
            <a key={l.key} href={import.meta.env.BASE_URL + l.href} onClick={() => setIsOpen(false)}>
              {t(l.key)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
