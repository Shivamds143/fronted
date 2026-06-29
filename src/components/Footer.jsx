import { HiOutlineSparkles } from "react-icons/hi";
import { FiTwitter, FiGithub, FiLinkedin } from "react-icons/fi";

const columns = [
  {
    title: "Product",
    links: ["Dashboard", "Analytics", "AI Engine", "Integrations", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API Reference", "Status", "Community", "Support"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Compliance"],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] px-4 pb-10 pt-16 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-azure)] to-[var(--color-violet)]">
                <HiOutlineSparkles className="text-white" />
              </span>
              NEXUS<span className="text-gradient">AI</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-[var(--color-muted)]">
              The AI-native admin dashboard for modern trading desks and
              finance teams.
            </p>
            <div className="mt-5 flex gap-3">
              {[FiTwitter, FiGithub, FiLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-azure-soft)]/40 hover:text-[var(--color-azure-soft)]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--color-dim)]">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-line)] pt-7 text-xs text-[var(--color-dim)] sm:flex-row">
          <p>© {new Date().getFullYear()} NexusAI. All rights reserved.</p>
          <p className="font-mono">Built for desks that don't sleep.</p>
        </div>
      </div>
    </footer>
  );
}
