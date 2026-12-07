import { timeline } from "../data/projects";
import { SectionHeading, SectionShell } from "../components/badge";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export const Experience = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = getTranslations(locale);

  return (
    <SectionShell id="experiencia" index="03" label={t.experienceTitle} titleId="experience-title">
      <SectionHeading id="experience-title" index="03">
        {t.experienceTitle}
      </SectionHeading>

      <ol className="mt-10 lg:mt-12">
        {timeline.map((item, index) => {
          const last = index === timeline.length - 1;
          return (
            <li
              key={item.id}
              className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 md:grid-cols-[200px_24px_minmax(0,1fr)] md:gap-x-4"
            >
              {/* Coluna de datas (desktop) */}
              <div className="hidden flex-col gap-1.5 pt-0.5 md:flex">
                <span className="font-mono text-xs tabular-nums text-fg">{item.period[locale]}</span>
                <span className="meta text-faint">{item.kind[locale]}</span>
              </div>

              {/* Trilho de 1px contínuo com nó de precisão */}
              <div aria-hidden="true" className="flex flex-col items-center">
                <span className="mt-1.5 h-[9px] w-[9px] shrink-0 rotate-45 border border-line-active bg-ink" />
                {last ? null : <span className="mt-2 w-px flex-1 bg-line-strong" />}
              </div>

              <div className={last ? "" : "pb-12 md:pb-14"}>
                <p className="mb-2 font-mono text-[11px] tabular-nums text-fg md:hidden">
                  {item.period[locale]} · <span className="text-faint uppercase">{item.kind[locale]}</span>
                </p>
                <h3 className="text-lg font-medium tracking-tight text-fg md:text-xl">{item.title[locale]}</h3>
                <p className="mt-1 text-sm text-muted">{item.org[locale]}</p>
                <ul className="mt-4 max-w-[68ch] space-y-2.5">
                  {item.summary[locale].map((line) => (
                    <li key={line.slice(0, 24)} className="flex gap-2.5 text-sm leading-relaxed text-muted-2">
                      <span aria-hidden="true" className="text-faint">
                        —
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
};
