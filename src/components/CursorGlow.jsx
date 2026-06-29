import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const cur = useRef({ x: -200, y: -200 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    window.addEventListener("mousemove", move);

    let raf;
    const tick = () => {
      cur.current.x += (pos.current.x - cur.current.x) * 0.12;
      cur.current.y += (pos.current.y - cur.current.y) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${cur.current.x - 200}px, ${
          cur.current.y - 200
        }px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-[2] h-[400px] w-[400px] rounded-full mix-blend-screen hidden md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(94,231,255,0.12) 0%, rgba(124,92,252,0.08) 40%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
}
