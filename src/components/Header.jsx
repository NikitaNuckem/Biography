import { useLang } from "../lib/useLang.js";
import { useTheme } from "../lib/useTheme.js";

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Header() {
  const { lang, t, setLang } = useLang();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b header-glass">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a
          href="/"
          className="font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
        >
          Frontend Aura
        </a>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-sm">
            <a className="nav-link transition-colors duration-200" href="#about">{t("nav_about")}</a>
            <a className="nav-link transition-colors duration-200" href="#stack">{t("nav_skills")}</a>
            <a className="nav-link transition-colors duration-200" href="#projects">{t("nav_projects")}</a>
            <a className="nav-link transition-colors duration-200" href="#contact">{t("nav_contact")}</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "ru" : "en")}
              className="toggle-btn rounded-full px-2.5 py-1 text-xs font-semibold"
              aria-label="Toggle language"
            >
              {lang === "en" ? "RU" : "EN"}
            </button>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="toggle-btn rounded-full w-8 h-8 flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
