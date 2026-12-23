import type { PointerEvent as ReactPointerEvent } from "react";

export function moveMagnet(event: ReactPointerEvent<HTMLElement>) {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - bounds.left - bounds.width / 2;
  const y = event.clientY - bounds.top - bounds.height / 2;
  event.currentTarget.style.transform = `translate3d(${x * 0.14}px, ${y * 0.14}px, 0)`;
}

export function resetMagnet(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "translate3d(0, 0, 0)";
}
