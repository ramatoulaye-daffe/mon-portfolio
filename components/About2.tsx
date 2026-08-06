"use client";
import { useLanguage } from "@/context/languageContext";

import{
    SiHtml5, SiCss, SiPython, SiPhp,SiMysql,
    SiJavascript, SiReact, SiNextdotjs,SiNodedotjs, SiTailwindcss, SiGit
} from "react-icons/si";
import{FaJava} from "react-icons/fa";
import{Phone, Mail, MapPin} from "lucide-react";

const techSkills = [
    { name: "HTML",       icon: SiHtml5,        color: "text-orange-500" },
    { name: "CSS",        icon: SiCss ,         color: "text-blue-500"  },
    { name: "JavaScript", icon: SiJavascript,   color: "text-yellow-500"  },
    { name: "Python",     icon: SiPython,       color: "text-green-500"  },
    { name: "PHP",        icon: SiPhp,          color: "text-purple-500"  },
    { name: "Java",       icon: FaJava,         color: "text-red-500"  },
    { name: "MySQL",      icon: SiMysql,        color: "text-red-500"  },
    { name: "React",      icon: SiReact,        color: "text-cyan-500"  },
    { name: "Next.js",    icon: SiNextdotjs,    color: "dark:text-white text-black"},
    { name: "Node.js",    icon: SiNodedotjs,    color: "text-green-500"  },
    { name: "Tailwind CSS",icon: SiTailwindcss, color: "text-teal-500"  },
    { name: "Git",         icon: SiGit,         color: "text-red-500"  },
];

const softSkills = [
  "Travail d'équipe", "Communication", "Résolution de problèmes", "Gestion du temps",
];

const languages = [
  { name: "Français", level: "Courant" },
  { name: "Wolof",    level: "Courant" },
  { name: "Anglais",  level: "Intermédiaire" },
];

const experiences = [
  {
    title: "Stage en Développement Web",
    place: "Nom de l'entreprise",
    date: "Juin 2025 – Juillet 2025",
    description: "Description de la mission réalisée.",
  },
];

const education = [
  {
    Diplome: "Licence 2 en Génie Logiciel",
    Ecole: "Institut Supérieur d'Informatique (ISI)",
    Annee: "En cours",
  },

  {
    Diplome: "Brevet de Technicien Supérieur en Informatique de Gestion",
    Ecole: "Institut Supérieur d'Informatique (ISI)",
    Annee: "2024 - 2026",
  },

  {
    Diplome: "Baccalauréat ",
    Ecole: "Lycée Cherif Samsidine Aidara / Velingara",
    Annee: "2023 - 2024",
  },
];

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="apropos" className="bg-slate-900 text-white py-18 px-6">
        <div className="">
            <p className="text-rose-400 mb-2 text-center">
               {t.About.subtitle}
            </p>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-6 text-center ">
               {t.About.title}
            </h2>
            {/* Colonne gauche */}
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div>
                    <p className="text-gray-300 mb-12 mt-8 max-w-2xl">
                        {t.About.description1}{" "}
                        <span className="text-red-400 font-semibold">Ramatoulaye Daffé</span>
                        {t.About.description2}{" "}

                        <br/><br/>
                        {t.About.description3}{" "}<span className="text-purple-400">{t.About.description4}{" "}</span>{t.About.description5}{" "}
                    
                        <br/><br/>
                        {t.About.description6}{" "}
                    </p>

                    <div className="bg-slate-950  border-slate-300 rounded-xl p-6">
                        <h3 className="text-xl font-semibold mb-5 text-transparent bg-gradient-to-r from-red-400 to-violet-500 bg-clip-text">
                            {t.About.contact}
                            </h3>
                            <ul className="text-gray-300 space-y-3 mb-8">
                            <li className="flex items-center gap-3">
                                <Mail size={18} />
                                ramatoulayedaffe0308@gmail.com
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} />
                                +221 77 122 90 13
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={18}  />
                                Keur Ndiaye Lo, Dakar, Sénégal
                            </li>
                            </ul>
                    </div> 
                    <div>
                        <h3 className="text-xl font-semibold mb-3 mt-8 text-transparent bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text">
                           {t.About.softSkillsTitle}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-8">
                            {t.About.softSkills.map((skill) => (
                                <span
                                key={skill}
                                className="text-sm px-3 py-1 rounded-full bg-slate-800 text-gray-300"
                                >
                                {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
                {/* Colonne droite */}
                <div>
                    <h3 className="text-xl font-semibold mb-3  mt-8 text-transparent bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text">
                    Compétences Techniques
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                        {techSkills.map(({name, icon, color}) => {
                            const Icon=icon as React.ElementType;
                            return (
                            <div
                                key={name}
                                className="flex flex-col items-center gap-2 bg-slate-950 border border-slate-700 rounded-xl py-6 hover:border-violet-500/50 hover:scale-105 transition-transform duration-300"
                                >
                                <Icon size={36} className={color} />
                                <span className="text-sm text-gray-300">{name}</span>
                            </div>
                            );
                        })}
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4 mt-10 text-transparent bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text">
                        Langues
                        </h3>
                        <ul className="text-gray-300 space-y-1">
                            {t.About.languages.map((lang) => (
                                <li
                                    key={lang.name}
                                    className="flex justify-between border-b border-slate-800 py-2"
                                    >
                                    <span>{lang.name}</span>
                                    <span className="text-violet-400">{lang.level}</span>
                                </li>
                            ))}
                        </ul>
                     </div>
                </div>
            </div>
               
            {/* 2e bloc */}
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div>
                    <h3 className="text-xl font-semibold mb-3 mt-10 text-transparent bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text">
                     Expériences
                    </h3>
                    <div className="space-y-6 mb-8">
                        {t.About.experiences.map((exp) => (
                            <div
                            key={exp.title}
                            className="border-l-2 border-transparent bg-gradient-to-b from-rose-400 to-violet-500 bg-clip-border pl-4 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-rose-400 before:to-violet-500"
                            >
                            <h4 className="font-semibold">{exp.title}</h4>
                            <p className="text-sm text-gray-500">{exp.place} · {exp.date}</p>
                            <p className="text-gray-300 mt-1">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div>
                    <h3 className="text-xl font-semibold mb-3 mt-10 text-transparent bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text">
                      Formation
                    </h3>
                    <div className="space-y-6">
                        {t.About.education.map((edu) => (
                            <div
                            key={edu.diploma}
                            className="pl-4 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-rose-400 before:to-violet-500"
                            >
                            <h4 className="font-semibold">{edu.diploma}</h4>
                            <p className="text-sm text-gray-500">{edu.school} · {edu.year}</p>
                            </div>
                        ))}
                    </div>
                </div> 
            </div>
        </div>
    </section>
  );
}