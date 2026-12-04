import { FadeIn } from "../UI/FadeIn";
import { Section } from "../UI/Section";
import { useLang } from "../../i18n/LanguageContext";
import { profile } from "../../data/profile";

// Texto a la izquierda y una ficha breve a la derecha: qué hago ahora, formación, idiomas y ubicación.
export function About() {
  const { t, tr } = useLang();
  const facts = [
    { label: t("about.now"), value: t("about.nowRole"), detail: t("about.nowDesc") },
    { label: t("about.education"), value: t("about.educationText") },
    { label: t("about.languages"), value: t("about.languagesText") },
    { label: t("about.location"), value: tr(profile.location) },
  ];

  return (
    <Section id="about" title={t("about.title")}>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <FadeIn className="lg:col-span-7">
          <div className="space-y-6 text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05} className="lg:col-span-5">
          <dl className="rounded-3xl border border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800">
            {facts.map((f) => (
              <div key={f.label} className="p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{f.label}</dt>
                <dd className="mt-1.5 font-medium text-neutral-900 dark:text-neutral-100">{f.value}</dd>
                {f.detail && <dd className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{f.detail}</dd>}
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </Section>
  );
}
