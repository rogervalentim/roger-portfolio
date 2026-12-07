"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Revela o conteúdo de uma seção uma única vez ao entrar no viewport
 * (opacity + translateY de no máximo 10px, só no compositor, CLS = 0).
 *
 * O HTML do servidor nasce visível: só esconde o que ainda está abaixo da
 * dobra depois da hidratação, então sem JS (ou com reduced motion) nada some.
 */
export function SectionReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
