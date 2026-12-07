"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Filtro segmentado com indicador deslizante em CSS puro.
 * O indicador é absoluto (não desloca layout) e mede o botão ativo.
 */
export function FilterTabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className = "",
}: {
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  // base: largura fixa na 1ª medição; depois só transform anima (nada de width).
  // moved: só liga a transição depois do 1º posicionamento (evita deslizar de x=0).
  const [indicator, setIndicator] = useState<{
    x: number;
    width: number;
    base: number;
    moved: boolean;
  } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!active) return;
      const x = active.offsetLeft;
      const width = active.offsetWidth;
      setIndicator((prev) => ({ x, width, base: prev?.base ?? width, moved: prev !== null }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      role="group"
      aria-label={label}
      className={`max-w-full overflow-x-auto rounded-lg border border-line bg-surface p-[3px] [scrollbar-width:none] ${className}`}
    >
      <div ref={listRef} className="relative flex w-max gap-0.5">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 origin-left rounded-md bg-surface-3 shadow-[inset_0_0_0_1px_var(--color-line)]"
          style={
            indicator
              ? {
                  width: indicator.base,
                  transform: `translateX(${indicator.x}px) scaleX(${indicator.width / indicator.base})`,
                  // Mola de MOTION_TOKENS.spring.tabIndicator convertida em linear().
                  transition: indicator.moved
                    ? "transform var(--motion-spring-tab-duration) var(--motion-spring-tab)"
                    : "none",
                }
              : { opacity: 0 }
          }
        />
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={value === item.value}
            onClick={() => onChange(item.value)}
            className={`relative inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-md px-3 text-[13px] transition-[color,transform] active:scale-[0.97] md:min-h-9 ${
              value === item.value ? "text-fg" : "text-muted hover:text-fg"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
