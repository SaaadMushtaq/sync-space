import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Radial glow backing */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[900px] h-[600px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>
      <div className="absolute top-1/3 -left-32 w-72 h-72 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-300 bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Now in public beta
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight text-white"
          >
            Collaborate faster,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400">
              ship together.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg text-slate-400 leading-relaxed"
          >
            SyncSpace brings your team's docs, tasks, and conversations into one
            seamless workspace — beautifully designed for modern teams that move
            fast.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href="#"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-200 shadow-xl shadow-violet-600/30 hover:shadow-violet-500/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              Start for free
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 border border-white/15 text-slate-300 hover:text-white hover:border-white/30 font-medium px-8 py-3.5 rounded-full text-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              See how it works
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-col items-center gap-3"
          >
            <p className="text-xs text-slate-600 uppercase tracking-widest">
              Trusted by teams at
            </p>
            <div className="flex items-center gap-8 flex-wrap justify-center">
              {["Vercel", "Stripe", "Linear", "Figma", "Notion"].map(
                (brand) => (
                  <span
                    key={brand}
                    className="text-slate-600 text-sm font-semibold tracking-wide hover:text-slate-400 transition-colors cursor-default"
                  >
                    {brand}
                  </span>
                ),
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="relative mt-20 mx-auto max-w-4xl"
        >
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-violet-500/30 via-fuchsia-500/20 to-blue-500/30 blur-sm" />
          <div className="relative rounded-2xl border border-white/10 bg-[#0d0d1a] overflow-hidden shadow-2xl shadow-violet-900/20">
            {/* Fake browser chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-4 flex-1 text-xs text-slate-600 bg-white/5 rounded-full px-4 py-1 text-center max-w-xs mx-auto">
                app.syncspace.io/workspace
              </span>
            </div>
            {/* Mock dashboard grid */}
            <div className="p-6 grid grid-cols-3 gap-4 min-h-[280px]">
              {/* Sidebar stub */}
              <div className="col-span-1 flex flex-col gap-3">
                {[80, 60, 70, 50, 65].map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-violet-500/30 shrink-0" />
                    <div
                      className={`h-2.5 rounded-full bg-white/10`}
                      style={{ width: `${w}%` }}
                    />
                  </div>
                ))}
              </div>
              {/* Main content stub */}
              <div className="col-span-2 flex flex-col gap-4">
                <div className="h-3 w-2/3 bg-white/10 rounded-full" />
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {[
                    "from-violet-600/20 to-blue-600/20",
                    "from-blue-600/20 to-cyan-600/20",
                    "from-fuchsia-600/20 to-violet-600/20",
                    "from-emerald-600/20 to-teal-600/20",
                  ].map((grad, i) => (
                    <div
                      key={i}
                      className={`rounded-xl bg-gradient-to-br ${grad} border border-white/5 p-3 flex flex-col gap-2`}
                    >
                      <div className="w-6 h-6 rounded bg-white/10" />
                      <div className="h-2 w-4/5 bg-white/10 rounded-full" />
                      <div className="h-2 w-3/5 bg-white/5 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
