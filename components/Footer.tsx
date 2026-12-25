"use client";

import { useLanguage } from "@/context/languageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#E8DDD5] dark:border-[#49373C] bg-[#F8F5F0] dark:bg-[#21191C] px-6 py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center text-sm text-[#655B5D] dark:text-[#C8B9BC]">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-[#641E2B] dark:text-[#D8A5AE]">
            Ramatoulaye Daffé
          </span>
          . {t.Footer.rights}
        </p>
        <p>{t.Footer.developed}</p>
      </div>
    </footer>
  );
}