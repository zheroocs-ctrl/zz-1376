import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "../lib/content";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (dict: Record<Lang, string>) => string;
};

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ro");

  useEffect(() => {
    const saved = localStorage.getItem("wave-lang") as Lang | null;
    if (saved === "ro" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("wave-lang", l);
    document.documentElement.lang = l;
  };

  const toggle = () => setLang(lang === "ro" ? "en" : "ro");
  const t = (dict: Record<Lang, string>) => dict[lang];

  return (
    <Ctx.Provider value={{ lang, setLang, toggle, t }}>{children}</Ctx.Provider>
  );
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
