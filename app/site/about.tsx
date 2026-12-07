import { aboutCopy, profile, stackCategories } from "../data/profile";
import { SectionHeading, SectionShell } from "../components/badge";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export const About = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = getTranslations(locale);

  return (
    <SectionShell id="sobre" index="01" label={t.aboutTitle} titleId="about-title">
      <SectionHeading id="about-title" index="01">
        {t.aboutTitle}
      </SectionHeading>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,476px)]">
        {/* Narrativa técnica */}
        <div>
          <div className="space-y-4 text-[15px] leading-[1.75] text-muted">
            {aboutCopy.paragraphs[locale].map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} className={index === 0 ? "text-muted-2" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5">
            {[
              { href: profile.github, label: "GitHub", external: true },
              { href: profile.linkedin, label: "LinkedIn", external: true },
              {
                href: locale === "en" ? profile.resumeEn : profile.resume,
                label: t.resume,
                external: false,
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : { download: true })}
                className="inline-flex min-h-11 items-center text-sm text-fg underline decoration-line-active decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>

        {/* Matriz de stack: células hairline que compartilham bordas. */}
        <div>
          <h3 className="sr-only">{t.stackTitle}</h3>
          <ul className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2">
            {stackCategories.map((category, index) => (
              <li
                key={category.title.en}
                className={`flex flex-col gap-3.5 border-b border-r border-line p-5 transition-colors hover:bg-surface ${
                  index === 0 ? "bg-surface" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-fg">{category.title[locale]}</span>
                  <span className="font-mono text-[11px] tabular-nums text-faint">
                    {String(category.items.length).padStart(2, "0")}
                    <span className="sr-only"> {t.stackCount}</span>
                  </span>
                </div>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-[1.8] text-muted sm:block">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
};
