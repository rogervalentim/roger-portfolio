import { heroCopy, profile } from "../data/profile";
import { ArrowIcon } from "../components/action-link";
import { CopyEmail } from "../components/copy-email";
import { Meta } from "../components/badge";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export const Hero = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = getTranslations(locale);

  const specs = [
    { label: t.specBase, value: "São Paulo, BR" },
    { label: t.specFocus, value: "React · Next.js · TypeScript" },
    { label: t.specFormat, value: t.specFormatValue },
  ];

  return (
    <section id="inicio" aria-labelledby="hero-title">
      <div className="frame">
        <div className="px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-24 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <span className="hero-enter-fade inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-2.5 pr-3">
              <span aria-hidden="true" className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-xs text-muted-2">{heroCopy.availability[locale]}</span>
            </span>
            <Meta className="hidden sm:inline">São Paulo, BR · UTC-3</Meta>
          </div>

          <h1
            id="hero-title"
            className="hero-enter-1 mt-10 max-w-[19ch] text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-fg md:mt-14"
          >
            {heroCopy.headline} <span className="text-faint">{heroCopy.headlineTail[locale]}</span>
          </h1>

          <div className="hero-enter-2 mt-10 flex flex-col-reverse gap-8 md:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            {/* Barra de ações tátil: um único contorno hairline, três segmentos. */}
            <div className="grid shrink-0 grid-cols-2 overflow-hidden rounded-lg border border-line bg-surface sm:flex">
              <a
                href="#projetos"
                className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 bg-fg px-4 text-sm font-medium text-ink transition-[background-color,transform] duration-120 hover:bg-white active:scale-[0.98] sm:min-h-11"
              >
                {t.viewProjects}
                <ArrowIcon />
              </a>
              <CopyEmail
                email={profile.email}
                locale={locale}
                variant="segment"
                className="min-h-12 border-r border-line sm:min-h-11"
              />
              <a
                href={locale === "en" ? profile.resumeEn : profile.resume}
                download
                className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm font-medium text-fg transition-[background-color,transform] duration-120 hover:bg-surface-2 active:scale-[0.98] sm:min-h-11"
              >
                {t.resume}
                <span className="font-mono text-[11px] font-normal text-muted">PDF</span>
              </a>
            </div>

            <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted md:text-base">
              {heroCopy.intro[locale]}
            </p>
          </div>
        </div>

        {/* Faixa de especificações: fatos do perfil em células hairline. */}
        <dl className="hero-enter-fade grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {specs.map((spec, index) => (
            <div
              key={spec.label}
              className={`flex flex-col gap-1.5 border-line px-5 py-4 sm:px-6 md:py-5 ${
                index % 2 === 0 ? "border-r" : "lg:border-r"
              } ${index < 2 ? "border-b lg:border-b-0" : ""}`}
            >
              <dt className="meta text-faint">{spec.label}</dt>
              <dd className="text-[13px] text-fg md:text-sm">{spec.value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 px-5 py-4 sm:px-6 md:py-5">
            <dt className="meta text-faint">{t.specLinks}</dt>
            <dd className="flex gap-4">
              {[
                { href: profile.github, label: "GitHub" },
                { href: profile.linkedin, label: "LinkedIn" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-3 inline-flex min-h-11 items-center gap-1 text-[13px] text-fg transition-colors hover:text-accent md:text-sm"
                >
                  {link.label}
                  <ArrowIcon className="text-muted" />
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
