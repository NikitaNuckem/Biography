import { useLang } from "../lib/useLang.js";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="mt-8">
      <div className="glass rounded-3xl p-8">
        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-start">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">{t("about_h2")}</h2>

            <p className="mt-4 text-zinc-200 leading-relaxed">{t("about_p1")}</p>
            <p className="mt-4 text-zinc-200 leading-relaxed">{t("about_p2")}</p>
            <p className="mt-4 text-zinc-200 leading-relaxed">{t("about_p3")}</p>
            <p className="mt-4 text-zinc-200 leading-relaxed">{t("about_p4")}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="skill-badge rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm text-purple-300">
                {t("about_badge_fe")}
              </span>
              <span className="skill-badge rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
                {t("about_badge_ui")}
              </span>
              <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
                {t("about_badge_wd")}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="skill-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("about_card1_label")}</div>
              <div className="mt-1 text-sm font-semibold">{t("about_card1_val")}</div>
              <p className="mt-2 text-xs text-zinc-500">{t("about_card1_desc")}</p>
            </div>
            <div className="skill-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("about_card2_label")}</div>
              <div className="mt-1 text-sm font-semibold">{t("about_card2_val")}</div>
              <p className="mt-2 text-xs text-zinc-500">{t("about_card2_desc")}</p>
            </div>
            <div className="skill-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("about_card3_label")}</div>
              <div className="mt-1 text-sm font-semibold">{t("about_card3_val")}</div>
              <p className="mt-2 text-xs text-zinc-500">{t("about_card3_desc")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
