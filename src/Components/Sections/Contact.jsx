import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import { FadeIn } from "../UI/FadeIn";
import { Section } from "../UI/Section";
import { Button } from "../UI/Button";
import { useLang } from "../../i18n/LanguageContext";
import { profile } from "../../data/profile";

export function Contact() {
  const { t } = useLang();

  const channels = [
    { title: "LinkedIn", icon: <FaLinkedin />, href: profile.linkedin, color: "text-blue-600" },
    { title: "GitHub", icon: <FaGithub />, href: profile.github, color: "text-neutral-900 dark:text-white" },
    { title: "WhatsApp", icon: <FaWhatsapp />, href: profile.whatsapp, color: "text-green-600" },
  ];

  return (
    <Section id="contact" title={t("contact.title")} subtitle={t("contact.subtitle")}>
      <FadeIn>
        <div className="flex flex-col items-start gap-8">
          <Button href={`mailto:${profile.email}`}>
            <FaEnvelope aria-hidden /> {profile.email}
          </Button>

          <div className="flex flex-wrap gap-4">
            {channels.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition-shadow"
              >
                <span className={`text-2xl ${c.color}`}>{c.icon}</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">{c.title}</span>
              </a>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
