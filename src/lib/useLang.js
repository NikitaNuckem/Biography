import { useState, useEffect } from "react";
import { getLang, setLang as _setLang, subscribeLang } from "./store.js";
import { translations } from "./i18n.js";

export function useLang() {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    return localStorage.getItem("lang") || "en";
  });

  useEffect(() => {
    setLang(getLang());
    return subscribeLang(setLang);
  }, []);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  const changeLang = (newLang) => _setLang(newLang);

  return { lang, t, setLang: changeLang };
}
