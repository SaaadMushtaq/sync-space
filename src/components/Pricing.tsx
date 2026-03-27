import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "0",
    period: "/month",
    description: "Perfect for small teams just getting started.",
    features: [
      "Up to 5 members",
      "5 GB storage",
      "Core workspace blocks",
      "7-day history",
      "Community support",
    ],
    cta: "Get started free",
    ctaStyle: "border border-white/15 text-white hover:bg-white/5",
    highlight: false,
    badge: null,
  },
  {
    name: "Pro",
    price: "18",
    period: "/mo per seat",
    description: "For growing teams who need more power and control.",
    features: [
      "Unlimited members",
      "100 GB storage",
      "All workspace blocks",
      "Unlimited history",
      "Priority support",
      "Advanced permissions",
      "Custom domains",
    ],
    cta: "Start 14-day trial",
    ctaStyle:
      "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-xl shadow-violet-600/30 hover:shadow-violet-500/50",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    price: "48",
    period: "/mo per seat",
    description: "For large orgs needing compliance and dedicated support.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "SSO & SAML",
      "SOC 2 Type II",
      "Dedicated success manager",
      "SLA guarantee",
      "On-prem option",
    ],
    cta: "Contact sales",
    ctaStyle: "border border-white/15 text-white hover:bg-white/5",
    highlight: false,
    badge: null,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[700px] h-[400px] bg-violet-700/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Simple,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              transparent pricing
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            No hidden fees. No annual lock-in. Cancel anytime.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ scale: plan.highlight ? 1.04 : 1.03, y: -6 }}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 cursor-default transition-shadow duration-300 ${
                plan.highlight
                  ? "bg-gradient-to-b from-violet-900/60 to-blue-900/40 border border-violet-500/40 shadow-2xl shadow-violet-600/20"
                  : "bg-white/[0.03] border border-white/10 shadow-xl"
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-xs font-bold tracking-wide uppercase bg-gradient-to-r from-violet-500 to-blue-500 text-white px-4 py-1 rounded-full shadow-lg shadow-violet-500/30">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name & description */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {plan.name}
                </h3>
                <p className="text-slate-400 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1">
                <span className="text-slate-400 text-lg self-start mt-2">
                  $
                </span>
                <span className="text-5xl font-extrabold text-white">
                  {plan.price}
                </span>
                <span className="text-slate-500 text-sm mb-1.5">
                  {plan.period}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/8" />

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <svg
                      className="w-4 h-4 shrink-0 text-violet-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className={`block text-center text-sm font-semibold py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
