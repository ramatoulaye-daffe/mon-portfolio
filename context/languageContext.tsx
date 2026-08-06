"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import {index , Language } from "@/translation";

type LanguageContextType = {
    lang: Language;
    setLang: (lang: Language) => void;
    t:typeof index.FR;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
    children,
}: {
    children:ReactNode;
}) {
    const [lang, setLang] = useState<Language>("FR");
        const value = {
            lang,
            setLang,
            t: index[lang],
        };
    return (
        <LanguageContext.Provider value={value}
        > 
          {children} 
        </LanguageContext.Provider>);     
        }

export function useLanguage() {
    const context = useContext(LanguageContext);
        if (!context) {
            throw new Error(
                "useLanguage doit être utilisé dans LanguageProvider"
            );
        }
    return context;
}