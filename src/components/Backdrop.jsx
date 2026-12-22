import { useEffect, useRef } from "react";

/** The 3D laptop behind every page. Sections steer it with data-pose. */
function Backdrop({ onReady }) {
  const holder = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;
    let cleanup;
    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full";
    holder.current.append(canvas);

    // three.js loads on its own so text and links never wait for it.
    import("../three/backdrop.js")
      .then(({ mountBackdrop }) => {
        if (cancelled) return;
        cleanup = mountBackdrop(canvas);
        onReadyRef.current?.();
      })
      .catch((err) => {
        console.warn("3D laptop unavailable:", err);
        if (!cancelled) onReadyRef.current?.();
      });

    return () => {
      cancelled = true;
      cleanup?.();
      canvas.remove();
    };
  }, []);

  return <div ref={holder} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-lvh bg-black" />;
}

export default Backdrop;
