import { FadeIn } from "../UI/FadeIn";
import { Section } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";

export function About() {
  const { t } = useLang();
  return (
    <Section id="about" title={t("about.title")}>
      <FadeIn>
        <div className="max-w-3xl space-y-6 text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
        </div>
      </FadeIn>
    </Section>
  );
}
