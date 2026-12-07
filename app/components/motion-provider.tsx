import type { ReactNode } from "react";
import { motionCssVariables } from "../lib/motion";

/**
 * Publica MOTION_TOKENS como variáveis CSS (--motion-*) no <head>.
 * Server component: zero JS no cliente; o React 19 iça o <style> com `precedence`.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <style href="motion-tokens" precedence="high">
        {motionCssVariables()}
      </style>
      {children}
    </>
  );
}
