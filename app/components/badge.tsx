import type { ReactNode } from "react";
import { SectionReveal } from "./section-reveal";

export function Meta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`meta ${className}`}>{children}</span>;
}

/**
 * Casca de seção do grid editorial: rail fixo à esquerda com o índice (desktop)
 * e coluna de conteúdo. No mobile o índice sobe para a linha do título.
 */
export function SectionShell({
  id,
  index,
  label,
  titleId,
  children,
}: {
  id: string;
  index: string;
  label: string;
  titleId: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId} className="border-t border-line">
      <div className="frame lg:grid lg:grid-cols-[200px_minmax(0,1fr)]">
        <span aria-hidden="true" className="tick tick-l" />
        <span aria-hidden="true" className="tick tick-r" />
        <div aria-hidden="true" className="hidden border-r border-line px-6 py-28 lg:block">
          <div className="sticky top-24 flex flex-col gap-2">
            <span className="font-mono text-xs tabular-nums text-accent">{index}</span>
            <span className="text-[13px] text-muted">{label}</span>
          </div>
        </div>
        <div className="min-w-0 px-5 py-16 sm:px-8 md:py-20 lg:px-12 lg:py-28">
          <SectionReveal>{children}</SectionReveal>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  id,
  index,
  children,
  className = "",
}: {
  id: string;
  index: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`flex items-baseline gap-3 border-b border-line pb-3 text-[28px] font-medium leading-tight tracking-tight text-fg lg:border-0 lg:pb-0 lg:text-[40px] lg:leading-[1.1] ${className}`}
    >
      <span aria-hidden="true" className="font-mono text-xs font-normal tabular-nums tracking-normal text-accent lg:hidden">
        {index}
      </span>
      {children}
    </h2>
  );
}
