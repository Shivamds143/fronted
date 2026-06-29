import { motion } from "framer-motion";
import { HiOutlineChatBubbleBottomCenterText } from "react-icons/hi2";
import { SectionHeading } from "./DashboardPreview";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Trusted by traders"
          title="Teams that moved faster with NexusAI"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="glass flex flex-col rounded-2xl p-7"
            >
              <HiOutlineChatBubbleBottomCenterText className="mb-4 text-2xl text-[var(--color-azure-soft)]" />
              <p className="flex-1 text-sm leading-relaxed text-[var(--color-ink)]">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-[var(--color-line)] pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-azure)]/40 to-[var(--color-violet)]/40 font-display text-xs font-semibold">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-[var(--color-dim)]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
