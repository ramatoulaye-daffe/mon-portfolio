"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/context/languageContext";

export default function Providers({
  children,
}: {

  children: React.ReactNode;

}) {
    
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
    >
      <LanguageProvider>
        {children}
      </LanguageProvider>
    </ThemeProvider>
  );
}