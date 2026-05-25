import { useLang } from "../lib/useLang.js";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer-glass border-t mt-16">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm flex flex-col gap-4">
        <div className="flex gap-4 footer-link-color">
          <a href="#" className="footer-link transition-colors duration-200">Telegram</a>
          <a href="#" className="footer-link transition-colors duration-200">Instagram</a>
          <a href="#" className="footer-link transition-colors duration-200">GitHub</a>
        </div>
        <div className="flex flex-col gap-1 footer-text-color">
          <div>© {new Date().getFullYear()} Frontend Aura — Nikita</div>
          <div className="footer-text-subtle">{t("footer_built")}</div>
        </div>
      </div>
    </footer>
  );
}
