import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLang } from "../../i18n/LanguageContext";
import { profile } from "../../data/profile";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800">
      <span>
        © {new Date().getFullYear()} {profile.name}. {t("footer.rights")}
      </span>
      <div className="flex gap-4 text-lg">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-neutral-900 dark:hover:text-neutral-100">
          <FaGithub />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-neutral-900 dark:hover:text-neutral-100">
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
}
