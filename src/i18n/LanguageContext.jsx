import { createContext, useContext, useEffect, useState } from "react";
import { ui } from "./ui";

const LanguageContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const languages = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "it", label: "Italiano" },
];
const codes = languages.map((l) => l.code);

// Idioma guardado; si no hay, el del navegador; si no es ninguno de los tres, inglés.
const initialLang = () => {
  const stored = localStorage.getItem("lang");
  if (codes.includes(stored)) return stored;
  const browser = navigator.language?.toLowerCase().slice(0, 2);
  return codes.includes(browser) ? browser : "en";
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // tr() acepta un texto simple o un objeto { es, en, it }.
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
