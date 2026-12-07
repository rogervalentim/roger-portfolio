// Tokens de motion (SPEC: taut, crisp & zero-overshoot). Fonte única: o
// MotionProvider publica estes valores como variáveis CSS (--motion-*),
// consumidas pelo @theme do Tailwind e pelas regras de globals.css.
export const MOTION_TOKENS = {
  ease: {
    outCrisp: [0.16, 1, 0.3, 1] as const, // entrada de elementos e modais
    inOutTaut: [0.2, 0, 0, 1] as const, // hover, filtros e troca de estado
    exitFast: [0.4, 0, 1, 1] as const, // saída rápida de overlays
  },
  duration: {
    instant: 0.12, // clique, cópia de e-mail, botões
    fast: 0.18, // hover de bordas, links e logo RV
    base: 0.28, // troca de filtro, accordions, drawer
    reveal: 0.36, // entrada de seções no viewport
  },
  spring: {
    tabIndicator: { type: "spring" as const, stiffness: 520, damping: 38, mass: 0.8 },
  },
  offset: {
    revealY: 10,
    hoverY: -2,
  },
} as const;

type Spring = { stiffness: number; damping: number; mass: number };

/**
 * Converte uma mola em `linear()` CSS + duração, resolvendo a resposta ao
 * degrau de x'' = -k(x-1) - c x' (de 0 a 1, velocidade inicial 0).
 * Assim a mola do indicador roda no compositor, sem biblioteca de animação.
 */
export function springToCss({ stiffness, damping, mass }: Spring, samples = 24) {
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const position = (t: number) => {
    if (zeta < 1) {
      const wd = w0 * Math.sqrt(1 - zeta * zeta);
      return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
    }
    // Amortecimento crítico/supercrítico: aproximação crítica, sem oscilação.
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  };
  // Duração = tempo até ficar a menos de 0,1% do destino.
  let duration = 0;
  while (Math.abs(1 - position(duration)) > 0.001 && duration < 2) duration += 0.004;
  const points = Array.from({ length: samples + 1 }, (_, i) =>
    (i === samples ? 1 : position((duration * i) / samples)).toFixed(4),
  );
  return { easing: `linear(${points.join(", ")})`, durationMs: Math.round(duration * 1000) };
}

const bezier = (curve: readonly number[]) => `cubic-bezier(${curve.join(", ")})`;

/** Variáveis CSS geradas a partir dos tokens. */
export function motionCssVariables() {
  const { ease, duration, offset, spring } = MOTION_TOKENS;
  const tab = springToCss(spring.tabIndicator);
  return `:root{--motion-ease-crisp:${bezier(ease.outCrisp)};--motion-ease-taut:${bezier(
    ease.inOutTaut,
  )};--motion-ease-exit:${bezier(ease.exitFast)};--motion-instant:${duration.instant * 1000}ms;--motion-fast:${
    duration.fast * 1000
  }ms;--motion-base:${duration.base * 1000}ms;--motion-reveal:${duration.reveal * 1000}ms;--motion-reveal-y:${
    offset.revealY
  }px;--motion-hover-y:${offset.hoverY}px;--motion-spring-tab:${tab.easing};--motion-spring-tab-duration:${
    tab.durationMs
  }ms}`;
}
