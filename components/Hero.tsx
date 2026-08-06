"use client";
import { useLanguage } from "@/context/languageContext";
import Image from "next/image";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <main
      id="accueil"
      className="min-h-screen bg-slate-950 text-white flex items-center px-6 pt-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
        {/* Colonne texte */}
        <div>
          <p className="text-rose-400 mb-2">
             {t.Hero.greeting}
          </p>

          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-4">
             Ramatoulaye Daffé
          </h1>

          <h2 className="text-2xl font-semibold text-white mb-4">
             {t.Hero.title}
          </h2>

          <p className="text-gray-300 max-w-md mb-8">
             {t.Hero.subtitle}  
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projets"
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-500 to-violet-600 px-6 py-3 font-medium hover:opacity-90 transition-opacity"
            >
              {t.Hero.button} →
            </a>

            <a
              href="/cv.pdf"
              className="flex items-center gap-2 rounded-lg border border-violet-500 px-6 py-3 font-medium text-violet-300 hover:bg-violet-500/10 transition-colors"
            >
              {t.Hero.downloadCV} ⬇
            </a>
          </div>
        </div>

        {/* Colonne photo */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-1 bg-gradient-to-br from-rose-400 to-violet-600">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
              <Image
                src="/profile.png"
                alt="Ramatoulaye Daffé"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}