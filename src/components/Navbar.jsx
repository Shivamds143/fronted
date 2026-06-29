import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSparkles, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import MagneticButton from "./MagneticButton";
import { navLinks } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.9 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-5"
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? "glass-strong border-glow" : "glass"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-azure)] to-[var(--color-violet)]">
            <HiOutlineSparkles className="text-white" />
          </span>
          NEXUS<span className="text-gradient">AI</span>
        </a>

        <ul className="hidden items-center gap-7 font-mono text-[12.5px] uppercase tracking-wide text-[var(--color-muted)] lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-[var(--color-azure-soft)]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="#login"
            className="font-mono text-[12.5px] uppercase tracking-wide text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
          >
            Login
          </a>
          <MagneticButton className="px-5 py-2.5 text-xs">Get Started</MagneticButton>
        </div>

        <button
          className="text-2xl text-[var(--color-ink)] lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="glass-strong absolute left-4 right-4 top-[78px] flex flex-col gap-4 rounded-2xl p-6 lg:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm uppercase tracking-wide text-[var(--color-muted)]"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex gap-3">
              <a href="#login" className="flex-1 rounded-full border border-[var(--color-line)] py-2.5 text-center text-sm">
                Login
              </a>
              <MagneticButton className="flex-1 py-2.5 text-sm">Get Started</MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
