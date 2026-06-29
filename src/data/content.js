export const revenueSeries = [
  { m: "Jan", revenue: 42, profit: 18 },
  { m: "Feb", revenue: 51, profit: 22 },
  { m: "Mar", revenue: 47, profit: 19 },
  { m: "Apr", revenue: 63, profit: 28 },
  { m: "May", revenue: 58, profit: 25 },
  { m: "Jun", revenue: 71, profit: 33 },
  { m: "Jul", revenue: 86, profit: 41 },
  { m: "Aug", revenue: 79, profit: 37 },
  { m: "Sep", revenue: 94, profit: 46 },
  { m: "Oct", revenue: 102, profit: 52 },
  { m: "Nov", revenue: 96, profit: 48 },
  { m: "Dec", revenue: 118, profit: 61 },
];

export const allocationSeries = [
  { name: "Equities", value: 42, color: "#5ee7ff" },
  { name: "Crypto", value: 23, color: "#7c5cfc" },
  { name: "Bonds", value: 18, color: "#3ef6c3" },
  { name: "Cash", value: 17, color: "#ff5d8f" },
];

export const tickerStocks = [
  { sym: "NXAI", price: "412.86", change: "+3.42%", up: true },
  { sym: "VRTX", price: "98.10", change: "-1.18%", up: false },
  { sym: "QNTM", price: "1,204.55", change: "+6.91%", up: true },
  { sym: "HLIX", price: "55.32", change: "+0.84%", up: true },
  { sym: "DRFT", price: "212.07", change: "-0.42%", up: false },
  { sym: "ORBT", price: "73.49", change: "+2.15%", up: true },
  { sym: "PLSR", price: "634.20", change: "+4.77%", up: true },
  { sym: "ZNTH", price: "29.81", change: "-2.03%", up: false },
];

export const recentOrders = [
  { id: "#NX-8841", client: "Atlas Capital", amount: "$48,200", status: "Filled" },
  { id: "#NX-8840", client: "Meridian Fund", amount: "$12,750", status: "Pending" },
  { id: "#NX-8839", client: "Orbit Trading", amount: "$93,400", status: "Filled" },
  { id: "#NX-8838", client: "Vantage Group", amount: "$5,920", status: "Cancelled" },
  { id: "#NX-8837", client: "Polaris Desk", amount: "$27,610", status: "Filled" },
];

export const activityFeed = [
  { who: "AI Engine", what: "Flagged unusual volume on QNTM", time: "2m ago" },
  { who: "Sarah K.", what: "Approved withdrawal request #4471", time: "14m ago" },
  { who: "Risk Bot", what: "Rebalanced portfolio allocation +3%", time: "38m ago" },
  { who: "Marcus T.", what: "Added new API integration: Plaid", time: "1h ago" },
  { who: "AI Engine", what: "Generated weekly performance report", time: "3h ago" },
];

export const teamMembers = [
  { name: "Sarah Kim", role: "Lead Analyst", online: true },
  { name: "Marcus Tan", role: "Quant Engineer", online: true },
  { name: "Elena Ruiz", role: "Risk Manager", online: false },
  { name: "David Cho", role: "Product Lead", online: true },
];

export const aiMessages = [
  { from: "ai", text: "Good morning. Portfolio is up 4.2% overnight — driven by QNTM and NXAI." },
  { from: "user", text: "Any risk flags I should know about?" },
  { from: "ai", text: "One: ZNTH volatility spiked 18%. Recommend reducing exposure by 5%." },
];

export const features = [
  {
    title: "AI Automation",
    desc: "Autonomous agents monitor markets and execute strategy 24/7, no manual oversight required.",
    icon: "automation",
  },
  {
    title: "Advanced Analytics",
    desc: "Multi-dimensional reporting with predictive models trained on real-time market signals.",
    icon: "analytics",
  },
  {
    title: "Cloud Storage",
    desc: "Encrypted, infinitely scalable storage for every trade, document, and audit trail.",
    icon: "cloud",
  },
  {
    title: "Security",
    desc: "Zero-trust architecture, hardware-key 2FA, and SOC 2 Type II compliance by default.",
    icon: "security",
  },
  {
    title: "Real-time Monitoring",
    desc: "Millisecond-latency dashboards track every position across every venue, live.",
    icon: "monitor",
  },
  {
    title: "API Integration",
    desc: "Connect any broker, exchange, or data provider through a single unified API layer.",
    icon: "api",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 0,
    period: "forever",
    tagline: "For individuals testing the waters.",
    features: ["1 portfolio", "Daily AI insights", "Community support", "Basic analytics"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 79,
    period: "month",
    tagline: "For active traders who need an edge.",
    features: [
      "Unlimited portfolios",
      "Real-time AI signals",
      "Priority support",
      "Advanced analytics",
      "API access",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: null,
    period: "contact us",
    tagline: "For funds and trading desks at scale.",
    features: [
      "Dedicated infrastructure",
      "Custom AI models",
      "24/7 white-glove support",
      "SLA & compliance suite",
      "On-prem deployment",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const testimonials = [
  {
    quote:
      "We cut our analysis time by 70% in the first month. The AI flags risks before our own team does.",
    name: "Priya Anand",
    role: "Head of Trading, Meridian Fund",
  },
  {
    quote:
      "The dashboard feels like it was built by traders, for traders. Every metric is exactly where I expect it.",
    name: "Jonas Weber",
    role: "Portfolio Manager, Orbit Capital",
  },
  {
    quote:
      "Migrating from three separate tools into one AI-native platform was the best infra decision we made this year.",
    name: "Lin Zhao",
    role: "CTO, Vantage Group",
  },
];

export const faqs = [
  {
    q: "How does the AI generate trading insights?",
    a: "Our models ingest live market data, order flow, and historical patterns, then surface anomalies and opportunities ranked by confidence score — refreshed every few seconds.",
  },
  {
    q: "Is my data and capital secure?",
    a: "Yes. We use zero-trust architecture, encrypted data at rest and in transit, and we're SOC 2 Type II compliant. We never have custody of your funds.",
  },
  {
    q: "Can I connect my existing broker or exchange?",
    a: "Most major brokers and exchanges connect in minutes through our unified API layer, with more integrations added monthly.",
  },
  {
    q: "What happens after my free trial ends?",
    a: "You'll be notified 3 days before your trial ends. If you don't upgrade, your account reverts to the Starter plan — your data stays intact.",
  },
  {
    q: "Do you offer support for teams and funds?",
    a: "Enterprise plans include dedicated infrastructure, a named support engineer, and custom onboarding for trading desks of any size.",
  },
];

export const navLinks = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Analytics", href: "#features" },
  { label: "Projects", href: "#features" },
  { label: "AI", href: "#ai" },
  { label: "Settings", href: "#faq" },
  { label: "Pricing", href: "#pricing" },
];
