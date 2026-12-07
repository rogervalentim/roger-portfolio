"use client";

import { useMemo, useState } from "react";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/project-card";
import { SectionHeading, SectionShell } from "../components/badge";
import { FilterTabs } from "../components/filter-tabs";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export function Projects({ locale = "pt" }: { locale?: Locale }) {
  const t = getTranslations(locale);
  const filters = t.filters;
  const [filter, setFilter] = useState<string>(filters[0]);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        if (filter === filters[0]) return true;
        if (filter === "Full-Stack / API")
          return (
            project.technologies.includes("Prisma") ||
            project.technologies.includes("TanStack Query")
          );
        return project.technologies.includes(filter);
      }),
    [filter, filters],
  );

  // O primeiro projeto do filtro ganha a faixa de destaque em largura total.
  const [featured, ...rest] = filteredProjects;

  return (
    <SectionShell id="projetos" index="02" label={t.projectsTitle} titleId="projects-title">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
        <div className="max-w-[44ch]">
          <SectionHeading id="projects-title" index="02">
            {t.projectsTitle}
          </SectionHeading>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{t.projectsDescription}</p>
        </div>
        <FilterTabs
          label={t.filtersLabel}
          items={filters.map((item) => ({ value: item as string, label: item }))}
          value={filter}
          onChange={setFilter}
          className="shrink-0 self-start xl:self-auto"
        />
      </div>

      <div key={filter} className="animate-swap-in mt-10 flex flex-col gap-4">
        {featured ? (
          <ProjectCard
            key={featured.id}
            project={featured}
            locale={locale}
            featured
            position={1}
            total={filteredProjects.length}
          />
        ) : null}
        {rest.length ? (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <li key={project.id} className="flex min-w-0">
                <ProjectCard
                  project={project}
                  locale={locale}
                  position={index + 2}
                  total={filteredProjects.length}
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </SectionShell>
  );
}
