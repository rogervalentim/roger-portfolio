"use client";

import { Fragment, useMemo, useState } from "react";
import { certificates, type CertificateCategory } from "../data/certificates";
import { ArrowIcon } from "../components/action-link";
import { SectionHeading, SectionShell } from "../components/badge";
import { FilterTabs } from "../components/filter-tabs";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

const categories: Array<"all" | CertificateCategory> = [
  "all",
  "ai-agents",
  "frontend-fullstack",
  "software-engineering",
  "productivity-other",
];

function categoryLabel(category: "all" | CertificateCategory, locale: Locale) {
  const labels = {
    pt: {
      all: "Todas",
      "ai-agents": "IA & Agentes",
      "frontend-fullstack": "Front-End & Full Stack",
      "software-engineering": "Engenharia de Software",
      "productivity-other": "Produtividade & Outros",
    },
    en: {
      all: "All",
      "ai-agents": "AI & Agents",
      "frontend-fullstack": "Front-End & Full Stack",
      "software-engineering": "Software Engineering",
      "productivity-other": "Productivity & Other",
    },
  } as const;
  return labels[locale][category];
}

/** "2026-11" → { year: "2026", month: "NOV" }; "2024" → { year: "2024" }. */
function splitIssueDate(issueDate: string, locale: Locale) {
  const [year, month] = issueDate.split("-");
  if (!month) return { year };
  const label = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", { month: "short" })
    .format(new Date(Number(year), Number(month) - 1, 1))
    .replace(".", "")
    .toUpperCase();
  return { year, month: label };
}

export function Certificates({ locale = "pt" }: { locale?: Locale }) {
  const t = getTranslations(locale);
  const [category, setCategory] = useState<"all" | CertificateCategory>("all");
  const [open, setOpen] = useState<string | null>(null);

  const filteredCertificates = useMemo(() => {
    const filtered =
      category === "all"
        ? certificates
        : certificates.filter((certificate) => certificate.category === category);

    return [...filtered].sort((a, b) => {
      if (!a.issueDate) return 1;
      if (!b.issueDate) return -1;
      return b.issueDate.localeCompare(a.issueDate);
    });
  }, [category]);

  return (
    <SectionShell id="certificates" index="04" label={t.certificatesTitle} titleId="certificates-title">
      <SectionHeading id="certificates-title" index="04">
        {t.certificatesTitle}
      </SectionHeading>
      <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted">
        {t.certificatesDescription}
      </p>

      <FilterTabs
        label={t.certificatesFilterLabel}
        items={categories.map((item) => ({ value: item, label: categoryLabel(item, locale) }))}
        value={category}
        onChange={setCategory}
        className="mt-8 w-fit"
      />

      <table className="mt-8 w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-y border-line">
            <th scope="col" className="meta h-10 w-16 pl-0 font-normal text-faint md:w-24 md:pl-3">
              {t.certYear}
            </th>
            <th scope="col" className="meta h-10 font-normal text-faint">
              {t.certName}
            </th>
            <th scope="col" className="meta hidden h-10 w-[200px] font-normal text-faint md:table-cell">
              {t.certIssuer}
            </th>
            <th scope="col" className="meta h-10 w-11 pr-0 text-right font-normal text-faint md:w-[160px] md:pr-3">
              <span className="sr-only md:not-sr-only">{t.certCredential}</span>
            </th>
          </tr>
        </thead>
        <tbody key={category} className="animate-swap-in">
          {filteredCertificates.map((certificate) => {
            const credentialHref =
              certificate.credentialUrl ??
              (certificate.attachment
                ? /^https?:\/\//.test(certificate.attachment)
                  ? certificate.attachment
                  : `/${certificate.attachment}`
                : undefined);
            const date = certificate.issueDate ? splitIssueDate(certificate.issueDate, locale) : null;
            const isOpen = open === certificate.id;
            const detailsId = `${certificate.id}-details`;
            const credentialLabel = certificate.credentialUrl ? t.viewCredential : t.viewAttachment;

            return (
              <Fragment key={certificate.id}>
                <tr
                  className={`align-top transition-colors ${
                    isOpen ? "bg-surface" : "border-b border-line hover:bg-surface"
                  }`}
                >
                  <td className="py-3 pl-0 md:pl-3">
                    {date ? (
                      <time dateTime={certificate.issueDate ?? undefined} className="flex min-h-11 items-center gap-1.5 font-mono tabular-nums md:min-h-8">
                        <span className="text-xs text-fg md:text-[13px]">{date.year}</span>
                        {date.month ? <span className="hidden text-[11px] text-faint sm:inline">{date.month}</span> : null}
                      </time>
                    ) : (
                      <span className="flex min-h-11 items-center font-mono text-xs text-faint md:min-h-8">
                        —<span className="sr-only">{t.dateUnavailable}</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-3">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      onClick={() => setOpen(isOpen ? null : certificate.id)}
                      className="group flex min-h-11 w-full cursor-pointer items-start gap-2.5 py-1 text-left md:min-h-8 md:items-center"
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={`mt-1 shrink-0 text-faint transition-[transform,color] duration-280 group-hover:text-fg md:mt-0 ${
                          isOpen ? "rotate-90 text-fg" : ""
                        }`}
                      >
                        <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-medium leading-snug text-fg">{certificate.title[locale]}</span>
                        <span className="text-[13px] text-muted md:hidden">{certificate.issuer}</span>
                      </span>
                    </button>
                  </td>
                  <td className="hidden py-3 md:table-cell">
                    <span className="flex min-h-8 items-center text-sm text-muted">{certificate.issuer}</span>
                  </td>
                  <td className="py-3 pr-0 text-right md:pr-3">
                    {credentialHref ? (
                      <a
                        href={credentialHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${credentialLabel}: ${certificate.title[locale]}`}
                        className="ml-auto inline-flex min-h-11 min-w-11 items-center justify-end gap-1.5 text-[13px] text-fg transition-colors hover:text-accent md:min-h-8"
                      >
                        <span className="hidden md:inline">{credentialLabel}</span>
                        <ArrowIcon />
                      </a>
                    ) : null}
                  </td>
                </tr>
                <tr id={detailsId} hidden={!isOpen} className="animate-swap-in border-b border-line bg-surface">
                  <td className="hidden md:table-cell" />
                  <td colSpan={3} className="pb-5 pr-0 pl-[22px] md:pr-[172px]">
                    {certificate.description ? (
                      <p className="text-sm leading-relaxed text-muted">{certificate.description[locale]}</p>
                    ) : null}
                    <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted-2">
                      <span className="uppercase text-faint">{categoryLabel(certificate.category, locale)}</span>
                      {certificate.skills.map((skill) => (
                        <span key={skill}> · {skill}</span>
                      ))}
                    </p>
                  </td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </SectionShell>
  );
}
