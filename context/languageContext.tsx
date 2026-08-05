"use client";

import { createContext, useContext, useState } from "react";

type Language = "FR" | "EN";

interface LanguageContextType {
    lang: Language;
    setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);


export function LanguageProvider({
    children,
}: {
    children: React.ReactNode;
}) {

    const [lang, setLang] = useState<Language>("FR");

    return (
        <LanguageContext.Provider
            value={{
                lang,
                setLang,
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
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