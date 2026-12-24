import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { indonesian } from "@/config/translations";
export type Language = "id" | "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; t: (text: string) => string }>({ language: "id", setLanguage: () => {}, t: text => indonesian[text] ?? text });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("id");
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const t = (text: string) => language === "id" ? indonesian[text] ?? text : text;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
