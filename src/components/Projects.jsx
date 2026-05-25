import { useLang } from "../lib/useLang.js";

const PROJECT_DATA = [
  {
    url: "https://nikitanuckem.github.io/NewShop2/",
    badges: ["HTML", "CSS", "JavaScript"],
    tagKey: "proj1_tag",
    titleKey: "proj1_title",
    descKey: "proj1_desc",
  },
  {
    url: "https://nikitanuckem.github.io/Porsche/",
    badges: ["HTML", "CSS", "JavaScript"],
    tagKey: "proj2_tag",
    titleKey: "proj2_title",
    descKey: "proj2_desc",
  },
  {
    url: "https://nikitanuckem.github.io/Fengshui/",
    badges: ["HTML", "CSS"],
    tagKey: "proj3_tag",
    titleKey: "proj3_title",
    descKey: "proj3_desc",
  },
  {
    url: "https://react-notes-drab-two.vercel.app/",
    badges: ["React", "JavaScript"],
    tagKey: "proj4_tag",
    titleKey: "proj4_title",
    descKey: "proj4_desc",
  },
];

export default function Projects() {
  const { t } = useLang();

  return (
    <section id="projects" className="mt-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">{t("projects_h2")}</h2>
          <p className="mt-2 text-zinc-400">{t("projects_sub")}</p>
        </div>
        <a className="text-sm text-zinc-300 hover:text-white transition-colors duration-200" href="#contact">
          {t("projects_link")}
        </a>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {PROJECT_DATA.map((p) => (
          <a
            key={p.titleKey}
            className="group project-card rounded-2xl p-5 flex flex-col"
            href={p.url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="text-xs text-zinc-400">{t(p.tagKey)}</div>
            <div className="mt-2 font-semibold">{t(p.titleKey)}</div>
            <p className="mt-2 text-sm text-zinc-400 flex-1">{t(p.descKey)}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-300">
              {p.badges.map((b) => (
                <span key={b} className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
                  {b}
                </span>
              ))}
            </div>
            <div className="mt-4 text-sm text-zinc-300 group-hover:text-white transition-colors duration-200">
              {t("proj_open")}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
