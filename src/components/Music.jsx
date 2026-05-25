import { useLang } from "../lib/useLang.js";

export default function Music() {
  const { t } = useLang();

  return (
    <section id="music" className="mt-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">{t("music_h2")}</h2>
          <p className="mt-2 text-zinc-400">{t("music_sub")}</p>
        </div>
      </div>

      <div className="glass mt-6 rounded-3xl p-4 md:p-6">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/playlist/7GARGjOW1S1025pWAB6Y3d?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </section>
  );
}
