/**
 * Monograma RV (grid 32x32, traço 2.25, miter): a perna do R a 45° é o braço
 * esquerdo do V; o vértice é um nó em losango — o mesmo da linha do tempo.
 */
function RvMark({ accent, className = "" }: { accent: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinejoin="miter"
      strokeMiterlimit="4"
      strokeLinecap="square"
      className={className}
    >
      <path d="M5 25V7h7l3 3v3l-3 3H5" />
      <path d="M9 16l6.75 6.75M20.25 22.75 26 17V7" />
      {/* O deslocamento do hover fica no <g>: CSS transform no <rect> anularia o rotate. */}
      <g className="transition-transform group-hover:translate-x-[0.5px] group-hover:-translate-y-[0.5px] motion-reduce:transform-none">
        <rect
          x="16.25"
          y="22.25"
          width="3.5"
          height="3.5"
          transform="rotate(45 18 24)"
          stroke="none"
          className={accent ? "fill-accent" : "fill-current"}
        />
      </g>
    </svg>
  );
}

function Badge({ accent }: { accent: boolean }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors group-hover:border-white/25">
      <RvMark accent={accent} className="h-5 w-5" />
    </span>
  );
}

/**
 * - mark: só o badge com o monograma
 * - lockup: badge + wordmark (o wordmark some abaixo de `sm` para caber PT | EN e o menu)
 * - mono: monograma inteiro em currentColor, sem badge (marcas d'água, PDF)
 * Coloque dentro de um elemento com `group` para ativar o hover.
 */
export function BrandLogo({ variant = "lockup" }: { variant?: "mark" | "lockup" | "mono" }) {
  if (variant === "mono") return <RvMark accent={false} className="h-8 w-8" />;
  if (variant === "mark") return <Badge accent />;
  return (
    <span className="inline-flex items-center gap-2.5">
      <Badge accent />
      <span className="hidden text-sm font-medium tracking-[-0.02em] text-fg sm:inline">Roger Valentim</span>
    </span>
  );
}
