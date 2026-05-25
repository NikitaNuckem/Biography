import { useLang } from "../lib/useLang.js";

export default function Skills() {
  const { t } = useLang();

  return (
    <section id="stack" className="mt-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">{t("skills_h2")}</h2>
          <p className="mt-2 text-zinc-400">{t("skills_sub")}</p>
        </div>
        <a className="text-sm text-zinc-300 hover:text-white transition-colors duration-200" href="#projects">
          {t("skills_link")}
        </a>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="skill-card rounded-3xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("skills_lang_label")}</div>
              <div className="mt-1 text-lg font-semibold">{t("skills_lang_title")}</div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300">Core</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-zinc-300">
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">HTML</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">CSS</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">JavaScript</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">TypeScript</span>
          </div>
          <p className="mt-4 text-sm text-zinc-400">{t("skills_lang_desc")}</p>
        </div>

        <div className="skill-card rounded-3xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("skills_fw_label")}</div>
              <div className="mt-1 text-lg font-semibold">{t("skills_fw_title")}</div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300">Core</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-zinc-300">
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">React</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">Next.js</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">TailwindCSS</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">Framer Motion</span>
          </div>
          <p className="mt-4 text-sm text-zinc-400">{t("skills_fw_desc")}</p>
        </div>

        <div className="skill-card rounded-3xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("skills_state_label")}</div>
              <div className="mt-1 text-lg font-semibold">{t("skills_state_title")}</div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300">Core</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-zinc-300">
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">Redux Toolkit</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">Git</span>
          </div>
          <p className="mt-4 text-sm text-zinc-400">{t("skills_state_desc")}</p>
        </div>

        <div className="skill-card rounded-3xl p-6 md:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("skills_design_label")}</div>
              <div className="mt-1 text-lg font-semibold">{t("skills_design_title")}</div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300">Also</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-zinc-300">
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">Figma</span>
            <span className="skill-badge rounded-full border border-white/10 bg-white/5 px-2 py-1">UI/UX</span>
          </div>
          <p className="mt-4 text-sm text-zinc-400">{t("skills_design_desc")}</p>
        </div>
      </div>
    </section>
  );
}
