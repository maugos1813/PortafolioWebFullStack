import { createContext, useContext, useEffect, useState } from "react";
import { ui } from "./ui";

const LanguageContext = createContext(null);

const initialLang = () => {
  const stored = localStorage.getItem("lang");
  if (stored === "es" || stored === "en") return stored;
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // tr() acepta un texto simple o un objeto { es, en }.
  const tr = (value) =>
    value && typeof value === "object" && !Array.isArray(value) && "es" in value
      ? value[lang] ?? value.es
      : value;

  const t = (key) => ui[lang][key] ?? ui.es[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LanguageContext);
