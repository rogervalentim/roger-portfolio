"use client";

import { useRef } from "react";
import type { ProjectCardProps } from "../types";
import { ArrowIcon } from "./action-link";
import { Meta } from "./badge";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

/**
 * Estudo de caso em drawer lateral (<dialog> nativo): showModal() já entrega
 * trap de foco, Esc para fechar e inert no restante da página.
 */
export function ProjectDetailsModal({
  project,
  locale = "pt",
  prominent = false,
}: {
  project: ProjectCardProps;
  locale?: Locale;
  prominent?: boolean;
}) {
  const t = getTranslations(locale);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const sections = [
    { label: t.challenge, body: project.challenge[locale] },
    { label: t.solution, body: project.solution[locale] },
    { label: t.uiDecisions, body: project.uiDecisions[locale] },
  ];

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={
          prominent
            ? "inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-line-strong px-3 text-[13px] text-fg transition-colors hover:border-line-active hover:bg-surface-2 md:min-h-9"
            : "inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap text-[13px] text-muted underline decoration-line-active decoration-1 underline-offset-4 transition-colors hover:text-fg hover:decoration-accent"
        }
      >
        {t.caseStudy}
        {prominent ? (
          <span aria-hidden="true" className="font-mono text-[11px] text-faint">
            →
          </span>
        ) : null}
      </button>
      <dialog
        ref={dialogRef}
        data-stack-dialog
        aria-labelledby={`${project.id}-case-title`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-[560px] overflow-y-auto overscroll-contain border-l border-line-strong bg-ink p-0 text-fg"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink/95 px-5 py-4 backdrop-blur md:px-8">
          <div>
            <Meta>{t.caseStudyTitle}</Meta>
            <h2
              id={`${project.id}-case-title`}
              className="mt-1 text-2xl font-medium tracking-tight text-fg"
            >
              {project.title[locale]}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t.close}
            onClick={() => dialogRef.current?.close()}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="m6 6 12 12M6 18 18 6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-5 pb-10 md:px-8">
          {/* Ficha técnica em células hairline */}
          <dl className="grid grid-cols-1 border-b border-line sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="border-line py-5 sm:border-r sm:pr-6">
              <dt className="meta">{t.stack}</dt>
              <dd className="mt-2 font-mono text-xs leading-[1.8] text-muted-2">
                {project.technologies.join(" · ")}
              </dd>
            </div>
            <div className="border-t border-line py-5 sm:border-t-0 sm:pl-6">
              <dt className="meta">{t.caseLinks}</dt>
              <dd className="mt-1 flex gap-4 sm:flex-col sm:gap-0">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent sm:min-h-8"
                >
                  {t.liveDemo}
                  <ArrowIcon />
                </a>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg sm:min-h-8"
                  >
                    {t.sourceCode}
                    <ArrowIcon />
                  </a>
                ) : null}
              </dd>
            </div>
          </dl>

          <dl>
            {sections.map((section, index) => (
              <div key={section.label} className="border-b border-line py-6 pl-8">
                <dt className="relative text-sm font-medium text-fg">
                  <span aria-hidden="true" className="absolute -left-8 top-px font-mono text-[11px] font-normal tabular-nums text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </dt>
                <dd className="mt-2 text-sm leading-[1.75] text-muted-2">{section.body}</dd>
              </div>
            ))}
            <div className="py-6 pl-8">
              <dt className="relative text-sm font-medium text-fg">
                <span aria-hidden="true" className="absolute -left-8 top-px font-mono text-[11px] font-normal tabular-nums text-faint">
                  04
                </span>
                {t.highlights}
              </dt>
              <dd>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights[locale].map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-2">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 border border-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
              </dd>
            </div>
          </dl>
        </div>
      </dialog>
    </>
  );
}
