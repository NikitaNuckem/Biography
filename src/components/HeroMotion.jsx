import { motion } from "framer-motion";
import { useLang } from "../lib/useLang.js";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export default function HeroMotion() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent backdrop-blur-xl p-8 md:p-12">
      <div className="pointer-events-none absolute -top-24 left-24 h-80 w-80 rounded-full bg-purple-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-24 h-80 w-80 rounded-full bg-cyan-500/30 blur-3xl" />

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
        className="relative"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t("hero_status")}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-purple-400">
            {t("hero_label")}
          </div>
          <h1 className="mt-2 text-5xl font-bold tracking-tighter md:text-7xl">
            {t("hero_h1")} <span className="text-zinc-400">{t("hero_h1_span")}</span>
          </h1>
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-200 md:text-lg"
        >
          {t("hero_body")}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 grid gap-3 md:grid-cols-2">
          <a href="#projects" className="hero-cta-card rounded-2xl p-4">
            <div className="text-xs text-zinc-400">{t("hero_cta1_label")}</div>
            <div className="mt-1 text-sm font-medium">{t("hero_cta1")}</div>
          </a>
          <a href="#contact" className="hero-cta-card rounded-2xl p-4">
            <div className="text-xs text-zinc-400">{t("hero_cta2_label")}</div>
            <div className="mt-1 text-sm font-medium">{t("hero_cta2")}</div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
