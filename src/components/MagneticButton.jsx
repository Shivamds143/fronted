import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MagneticButton({
  children,
  className,
  variant = "primary",
  as = "button",
  ...props
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.28}px, ${y * 0.32}px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = `translate(0px, 0px)`;
  };

  const Comp = motion[as] || motion.button;

  const styles = {
    primary:
      "bg-gradient-to-r from-[var(--color-azure)] to-[var(--color-violet)] text-white shadow-[0_0_30px_-5px_rgba(94,231,255,0.6)]",
    ghost:
      "glass text-[var(--color-ink)] hover:border-[var(--color-azure-soft)]/40",
  };

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-[transform,box-shadow,border-color] duration-300 ease-out",
        styles[variant],
        className
      )}
      style={{ transitionProperty: "transform, box-shadow, border-color" }}
      {...props}
    >
      {children}
    </Comp>
  );
}
