"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {Home, User, Briefcase, FolderKanban, Mail, Sun, Moon} from "lucide-react";
import { useTheme } from "next-themes";

const links = [
    {href: "#accueil", label: "Accueil", icon: Home},
    {href: "#apropos", label: "À propos", icon: User},
    {href: "#services", label: "Services", icon: Briefcase},
    {href: "#projets", label: "Projets", icon: FolderKanban},
    {href: "#contact", label: "Contact", icon: Mail},
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [lang, setLang] = useState<"FR" | "EN">("FR");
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
        <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-violet-500/20 shadow-lg shadow-violet-900/20">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                <Link
                href="#accueil"
                onClick={() => setActive("#accueil")}
                className="text-2xl font-extrabold tracking-wide"
            >
                    <span className="text-white">Ramatoulaye</span>{" "}
                    <span className="text-violet-400">Daffé</span>
                </Link>

                {/*Liens de navigation */}
                <ul className="hidden md:flex items-center gap-8 text-gray-300 ">
                    {links.map(({href, label, icon :Icon}) => {
                        const isActive = active === href;
                        return (
                            <li key={href}>
                                <Link
                                    href={href} 
                                    onClick={() => setActive(href)}
                                    className={`relative flex items-center gap-2 py-2 transition-all duration-300 ${
                                        isActive ? "text-white font-semibold" : "text-gray-400 hover:text-violet-400"
                                        }`}
                                    >
                                    <Icon size={18} />
                                    {label}
                                    {isActive && (
                                        <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-violet-500" />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            
            
                <div className="hidden md:flex items-center gap-3">
                    <div className="flex items-center bg-slate-800 rounded-full p-1 text-sm">
                        <button
                            onClick={() => setLang("EN")}
                            className={`px-3 py-1 rounded-full transition-colors ${
                                lang === "EN" ? "bg-violet-500 text-white" : "text-gray-400 hover:text-white"
                            }`}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLang("FR")}
                            className={`px-3 py-1 rounded-full transition-colors ${
                                lang === "FR" ? "bg-violet-500 text-white" : "text-gray-400 hover:text-white"
                            }`}
                        >
                            FR
                        </button>
                    </div>

                    {/* Theme */}
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            aria-label="Changer le thème"
                            className="rounded-full p-2 transition hover:bg-slate-800"
                        >
                            {theme === "dark" ? (
                                <Sun
                                    size={18}
                                    color="#FACC15"
                                />
                            ) : (
                                <Moon
                                    size={18}
                                    color="#ffffff"
                                />
                            )}
                        </button>
                    )}
                </div>
                
                <button className="md:hidden  hover:text-violet-400 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Ouvrir le menu"
                    >
                    {isOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Menu mobile */}
            {isOpen &&(
                <ul className="md:hidden flex flex-col  gap-4 px-6 pb-6 text-gray-300 bg-slate-950">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link 
                                href={link.href} 
                                onClick={() => setIsOpen(false)}
                                className="hover:text-white transition-colors" 
                            >
                                {link.label}
                            </Link>
                        </li>
                   ))}
                </ul>
            )}
        </nav>
    );
}