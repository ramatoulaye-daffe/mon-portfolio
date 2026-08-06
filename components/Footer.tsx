"use client";
import { useLanguage } from "@/context/languageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-slate-900 py-6 text-white text-center">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-slate-400">
          &copy; {new Date().getFullYear()} Ramatoulaye Daffé.{t.Footer.rights}
        </p>
        <p className="mt-2 text-slate-400">
          {t.Footer.developed}
       </p>
      </div>
    </footer>
  );
}