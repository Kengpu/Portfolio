import { useEffect, useRef } from "react";

/** Code brackets that trail the mouse and tighten over anything clickable. */
function CodeCursor() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current;
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;
    let shown = false;

    const tick = () => {
      at.x += (target.x - at.x) * 0.18;
      at.y += (target.y - at.y) * 0.18;
      el.style.transform = `translate(${at.x}px, ${at.y}px)`;
      const settled = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const move = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!shown) Object.assign(at, target);
      shown = true;
      el.style.opacity = e.target.closest?.("input, textarea") ? 0 : 1;
      el.dataset.locked = Boolean(e.target.closest?.("a, button"));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      shown = false;
      el.style.opacity = 0;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="code-cursor">
      <svg viewBox="0 0 60 60" fill="none" stroke="#fff" strokeWidth="2">
        <path d="M19 14L4 30l15 16M41 14l15 16-15 16" />
      </svg>
    </div>
  );
}

export default CodeCursor;
