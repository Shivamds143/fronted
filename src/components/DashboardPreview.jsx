import { motion } from "framer-motion";
import RevenueCards from "./dashboard/RevenueCards";
import { RevenueChart, AllocationDonut } from "./dashboard/Charts";
import ProjectTimeline from "./dashboard/ProjectTimeline";
import ActivityFeed from "./dashboard/ActivityFeed";
import AIChat from "./dashboard/AIChat";
import RecentOrders from "./dashboard/RecentOrders";
import { TeamPanel, NotificationsPanel } from "./dashboard/TeamAndNotifications";
import Calendar from "./dashboard/Calendar";

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="relative px-4 py-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Live Preview"
          title="A command center built for speed"
          desc="Every widget below is wired with live-feeling data — revenue, risk, projects, and your AI co-pilot, all in one glass canvas."
        />

        <div className="mt-12 grid grid-cols-1 gap-4">
          <RevenueCards />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <RevenueChart />
            <AllocationDonut />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <AIChat />
            <ProjectTimeline />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <RecentOrders />
            <ActivityFeed />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <TeamPanel />
            <NotificationsPanel />
            <Calendar />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, desc, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-azure-soft)]">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-sm text-[var(--color-muted)] sm:text-base">{desc}</p>}
    </motion.div>
  );
}
