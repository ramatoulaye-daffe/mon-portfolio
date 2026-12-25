"use client";

import { useLanguage } from "@/context/languageContext";
import Image from "next/image";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <main
      id="accueil"
      className="min-h-screen bg-background text-foreground flex items-center px-6 pt-20 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">

        {/* Colonne texte */}
        <div>
          <p className="text-primary dark:text-[#D8A5AE] mb-3 font-medium">
            {t.Hero.greeting}
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold text-primary dark:text-[#D8A5AE] mb-4">
            Ramatoulaye Daffé
          </h1>

          <h2 className="text-2xl font-semibold mb-4">
            {t.Hero.title}
          </h2>

          <p className="text-[#655B5D] dark:text-[#C8B9BC] max-w-md mb-8 leading-relaxed">
            {t.Hero.subtitle}
          </p>

          {/* Boutons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projets"
              className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-white hover:bg-primary-hover transition-colors shadow-md"
            >
              {t.Hero.button} 
            </a>

            <a
              href="/cv.pdf"
              className="flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-medium text-primary dark:text-[#D8A5AE] hover:bg-primary/10 transition-colors"
            >
              {t.Hero.downloadCV}
            </a>
          </div>
        </div>

        {/* Colonne photo */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 h-80 md:w-96 md:h-[430px] rounded-3xl p-1 bg-gradient-to-br from-primary to-[#D8C3AE] shadow-xl">
            <div className="w-full h-full rounded-[22px] overflow-hidden bg-surface">
              <Image
                src="/profile.png"
                alt="Ramatoulaye Daffé"
                width={400}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
