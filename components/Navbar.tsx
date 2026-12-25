"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, User, Briefcase, FolderKanban, Mail, Sun, Moon,} from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/languageContext";
import { index } from "@/translation";

type NavKey = keyof typeof index.FR.Navbar;

const links: {
  href: string;
  key: NavKey;
  icon: React.ElementType;
}[] = [
  { href: "#accueil", key: "home", icon: Home },
  { href: "#apropos", key: "about", icon: User },
  { href: "#services", key: "services", icon: Briefcase },
  { href: "#projets", key: "projects", icon: FolderKanban },
  { href: "#contact", key: "contact", icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const [active, setActive] = useState("#accueil");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#F8F5F0]/90 dark:bg-[#21191C]/90 backdrop-blur-xl border-b border-[#E8DDD5] dark:border-[#49373C] shadow-lg transition-colors duration-300">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="#accueil"
          onClick={() => setActive("#accueil")}
          className="text-2xl font-extrabold tracking-wide"
        >
          <span className="text-[#282326] dark:text-[#F8F5F0]">
            Ramatoulaye
          </span>{" "}
          <span className="text-[#641E2B] dark:text-[#D8A5AE]">
            Daffé
          </span>
        </Link>

        {/* Liens de navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, key, icon: Icon }) => {
            const isActive = active === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setActive(href)}
                  className={`relative flex items-center gap-2 py-2 transition-all duration-300 ${
                    isActive
                      ? "text-[#641E2B] dark:text-[#D8A5AE] font-semibold"
                      : "text-[#655B5D] dark:text-[#C8B9BC] hover:text-[#8B2635] dark:hover:text-[#D8A5AE]"
                  }`}
                >
                  <Icon size={18} />
                  {t.Navbar[key]}

                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#641E2B] dark:bg-[#D8A5AE]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Langue et thème */}
        <div className="hidden md:flex items-center gap-3">

          {/* Langue */}
          <div className="flex items-center bg-[#E8DDD5] dark:bg-[#302428] rounded-full p-1 text-sm">
            <button
              onClick={() => setLang("EN")}
              className={`px-3 py-1 rounded-full transition-colors ${
                lang === "EN"
                  ? "bg-[#641E2B] text-white"
                  : "text-[#655B5D] dark:text-[#C8B9BC] hover:text-[#641E2B] dark:hover:text-white"
              }`}
            >
              EN
            </button>

            <button
              onClick={() => setLang("FR")}
              className={`px-3 py-1 rounded-full transition-colors ${
                lang === "FR"
                  ? "bg-[#641E2B] text-white"
                  : "text-[#655B5D] dark:text-[#C8B9BC] hover:text-[#641E2B] dark:hover:text-white"
              }`}
            >
              FR
            </button>
          </div>

          {/* Thème */}
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label="Changer le thème"
              className="rounded-full p-2 text-[#641E2B] dark:text-[#F8F5F0] hover:bg-[#E8DDD5] dark:hover:bg-[#49373C] transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
          )}
        </div>

        {/* Menu mobile */}
        <button
          className="md:hidden text-[#641E2B] dark:text-[#F8F5F0] hover:text-[#8B2635] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Ouvrir le menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Navigation mobile */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pb-6 text-[#655B5D] dark:text-[#C8B9BC] bg-[#F8F5F0] dark:bg-[#21191C]">
          {links.map(({ href, key }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => {
                  setActive(href);
                  setIsOpen(false);
                }}
                className="hover:text-[#641E2B] dark:hover:text-[#D8A5AE] transition-colors"
              >
                {t.Navbar[key]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
