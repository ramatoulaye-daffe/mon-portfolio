import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/languageContext";


export const metadata: Metadata = {
    title: "Ramatoulaye Daffé",
    description: "Portfolio",
};


export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
            <body>
                <LanguageProvider>
                    {children}
                </LanguageProvider>
            </body>
        </html>
    );
}