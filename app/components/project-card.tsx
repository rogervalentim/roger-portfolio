"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import type { ProjectCardProps } from "../types";
import { ArrowIcon } from "./action-link";
import { Meta } from "./badge";
import { ProjectDetailsModal } from "./project-details-modal";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

// Alimenta o brilho de borda (.spotlight) com a posição do cursor.
function trackPointer(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
}

export function ProjectCard({
  project,
  locale = "pt",
  featured = false,
  position,
  total,
}: {
  project: ProjectCardProps;
  locale?: Locale;
  featured?: boolean;
  position: number;
  total: number;
}) {
  const t = getTranslations(locale);
  const { id, title, kicker, description, image, link, technologies, githubUrl } = project;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <article
      aria-labelledby={`${id}-title`}
      onPointerMove={trackPointer}
      className={`spotlight flex h-full w-full min-w-0 flex-col rounded-[10px] border bg-surface transition-[border-color,transform] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        featured
          ? "border-line-strong hover:border-line-active lg:grid lg:grid-cols-[minmax(0,1.13fr)_minmax(0,1fr)]"
          : "border-line hover:border-line-strong"
      }`}
    >
      {/* Preview em proporção fixa 16:10 (CLS = 0) */}
      <div
        className={`overflow-hidden rounded-t-[9px] bg-surface-2 ${
          featured ? "lg:rounded-l-[9px] lg:rounded-tr-none lg:border-r lg:border-line" : ""
        }`}
      >
        <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
          {featured ? (
            <>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-surface-3" />
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-surface-3" />
              <span aria-hidden="true" className="mr-1.5 h-2 w-2 rounded-full bg-surface-3" />
            </>
          ) : null}
          <span className="truncate font-mono text-[11px] text-muted">{new URL(link).host}</span>
        </div>
        <div className="relative aspect-[16/10] bg-ink">
          <Image
            src={image}
            alt={
              locale === "en"
                ? `Interface of the ${title.en} project`
                : `Interface do projeto ${title.pt}`
            }
            fill
            priority={featured}
            className="object-cover object-top"
            sizes={
              featured
                ? "(max-width: 1024px) 92vw, 520px"
                : "(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 300px"
            }
          />
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "" : "border-t border-line"}`}>
        <div className={`flex flex-1 flex-col ${featured ? "p-5 md:p-7" : "p-4 md:p-5"}`}>
          <div className="flex items-start justify-between gap-4">
            <Meta>{kicker[locale]}</Meta>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-faint">
              {pad(position)}/{pad(total)}
            </span>
          </div>
          <h3
            id={`${id}-title`}
            className={`mt-2.5 font-medium tracking-tight text-fg ${
              featured ? "text-[28px] leading-tight md:text-[32px]" : "text-xl"
            }`}
          >
            {title[locale]}
          </h3>
          <p className={`mt-2.5 leading-relaxed text-muted ${featured ? "text-[15px]" : "text-sm"}`}>
            {description[locale]}
          </p>
          <ul
            className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] leading-relaxed text-muted-2 md:text-xs"
            aria-label={locale === "en" ? `Technologies of ${title.en}` : `Tecnologias de ${title.pt}`}
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="after:ml-2 after:text-faint after:content-['·'] last:after:content-none"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`flex items-center gap-x-4 border-t border-line ${
            featured ? "mx-5 py-2 md:mx-7 md:py-3" : "px-4 md:px-5"
          }`}
        >
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              locale === "en" ? `Open the ${title.en} project` : `Abrir o projeto ${title.pt}`
            }
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[13px] font-medium text-fg transition-colors hover:text-accent"
          >
            {t.liveDemo}
            <ArrowIcon />
          </a>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                locale === "en" ? `${title.en} source code on GitHub` : `Código de ${title.pt} no GitHub`
              }
              className="inline-flex min-h-11 shrink-0 items-center text-[13px] text-muted transition-colors hover:text-fg"
            >
              {t.sourceCode}
            </a>
          ) : null}
          <div className="ml-auto">
            <ProjectDetailsModal project={project} locale={locale} prominent={featured} />
          </div>
        </div>
      </div>
    </article>
  );
}
