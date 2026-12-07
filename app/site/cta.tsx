import { profile } from "../data/profile";
import { ArrowIcon } from "../components/action-link";
import { CopyEmail } from "../components/copy-email";
import { SectionReveal } from "../components/section-reveal";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export const Cta = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = getTranslations(locale);

  const links = [
    { href: profile.linkedin, label: t.linkedinLabel, external: true },
    { href: profile.github, label: "GitHub", external: true },
    { href: locale === "en" ? profile.resumeEn : profile.resume, label: t.resume, external: false },
  ];

  return (
    <section id="contato" aria-labelledby="contact-title" className="border-y border-line">
      <div className="frame lg:grid lg:grid-cols-[200px_minmax(0,1fr)]">
        <span aria-hidden="true" className="tick tick-l" />
        <span aria-hidden="true" className="tick tick-r" />
        <div aria-hidden="true" className="hidden border-r border-line px-6 py-28 lg:block">
          <div className="sticky top-24 flex flex-col gap-2">
            <span className="font-mono text-xs tabular-nums text-accent">05</span>
            <span className="text-[13px] text-muted">{t.nav[5]}</span>
          </div>
        </div>

        <div className="min-w-0 px-5 pb-12 pt-16 sm:px-8 md:pt-20 lg:px-12 lg:pb-20 lg:pt-28">
          <SectionReveal>
          <p aria-hidden="true" className="mb-5 flex items-baseline gap-2.5 border-b border-line pb-3 lg:hidden">
            <span className="font-mono text-xs tabular-nums text-accent">05</span>
            <span className="text-[13px] text-muted">{t.nav[5]}</span>
          </p>
          <h2
            id="contact-title"
            className="max-w-[16ch] text-[clamp(2.25rem,6vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-fg"
          >
            {t.contactTitle}
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-muted md:text-base">
            {t.contactDescription}
          </p>

          {/* Linha de e-mail: o endereço é a peça principal, com cópia direta ao lado. */}
          <div className="mt-10 flex flex-col gap-4 border-y border-line py-5 md:flex-row md:items-center md:justify-between">
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-mono text-[15px] text-fg transition-colors hover:text-accent sm:text-xl md:text-2xl"
            >
              {profile.email}
            </a>
            <div className="flex flex-col gap-2 sm:flex-row">
              <CopyEmail email={profile.email} locale={locale} variant="primary" className="min-h-12 sm:min-h-11" />
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-medium text-fg transition-colors hover:border-line-active hover:bg-surface-2 sm:min-h-11"
              >
                {t.whatsapp}
              </a>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-3">
            {links.map((link, index) => (
              <li
                key={link.label}
                className={`border-b border-line sm:border-b-0 ${index < links.length - 1 ? "sm:border-r" : ""}`}
              >
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : { download: true })}
                  className={`flex min-h-14 items-center justify-between gap-3 text-sm text-fg transition-colors hover:text-accent ${
                    index === 0 ? "sm:pr-5" : "sm:px-5"
                  }`}
                >
                  {link.label}
                  {link.external ? (
                    <ArrowIcon className="text-faint" />
                  ) : (
                    <span className="font-mono text-[11px] text-faint">PDF</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};
