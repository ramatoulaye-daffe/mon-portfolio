
"use client";

import { useLanguage } from "@/context/languageContext";
import Image from "next/image";

import {
  SiHtml5,
  SiCss,
  SiPython,
  SiPhp,
  SiMysql,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiGit,
  SiLaravel,
  SiDocker,
  SiFlutter,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import { Code2,Database,Server,Monitor,GitBranch, Cpu,} from "lucide-react";
import { Mail, Phone, MapPin } from "lucide-react";

const skillGroups = [
  {
    title: "Langages de programmation",
    icon: Code2,
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "C#", icon: Code2, color: "#68217A" },
    ],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    title: "Bases de données",
    icon: Database,
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Oracle", icon: Database, color: "#F80000" },
      { name: "SQL", icon: Database, color: "#4479A1" },
    ],
  },
  {
    title: "Outils et DevOps",
    icon: GitBranch,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    title: "Mobile et IoT",
    icon: Cpu,
    skills: [
      { name: "Flutter", icon: SiFlutter, color: "#02569B" },
      { name: "IoT", icon: Cpu, color: "#0D9488" },
    ],
  },
];

export default function About2() {
  const { t } = useLanguage();
  const a = t.About;

  return (
    <section
      id="apropos"
      className="bg-background text-foreground py-20 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-14">
          <p className="text-primary dark:text-[#D8A5AE] mb-2 font-medium">
            {a.subtitle}
          </p>

          <h2 className="text-4xl font-extrabold text-primary dark:text-[#D8A5AE] mb-5">
            {a.title}
          </h2>

          <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
        </div>

        
        {/* BLOC 1 : Présentation */}
        <div className="grid md:grid-cols-2  items-stretch mb-20">

            {/* Photo : Burgundy Elegance */}
            <div className="flex justify-center md:justify-start">
                <div className="group flex w-full max-w-72 md:max-w-none lg:max-w-96 flex-col p-2 rounded-2xl border border-[#641E2B] dark:border-[#8B2635] bg-[#F8F5F0] dark:bg-[#302428] shadow-xl">
                    <div className="relative flex-1 aspect-[4/5] md:aspect-auto overflow-hidden rounded-xl">
                        <Image
                            src="/profile.png"
                            alt="Portrait de Ramatoulaye Daffé"
                            fill
                            priority
                            sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 288px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                </div>
            </div>

            {/* Présentation */}
            <div>
                <span className="inline-block text-sm font-semibold tracking-wide uppercase text-primary dark:text-[#D8A5AE] mb-4">
                 {a.intro}
                </span>

                <div className="space-y-4 text-[#655B5D] dark:text-[#C8B9BC] leading-relaxed">
                <p>
                    {a.description1}{" "}
                    <span className="text-primary dark:text-[#D8A5AE] font-semibold">
                    Ramatoulaye Daffé
                    </span>
                    {" "}{a.description2}
                </p>

                <p>
                    {a.description3}{" "}
                    <span className="text-primary dark:text-[#D8A5AE] font-semibold">
                    {a.description4}
                    </span>{" "}
                    {a.description5}
                </p>

                <p>{a.description6}</p>
                </div>

                {/* boutons */}
                <div className="flex flex-wrap gap-4 mt-8">
                    <a
                        href="/cv.pdf"
                        download
                        className="rounded-full bg-[#641E2B] dark:bg-[#8B2635] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                        {a.bouton}
                    </a>

                    <a
                        href="#contact"
                        className="rounded-full border border-[#641E2B] dark:border-[#D8A5AE] px-6 py-3 text-sm font-semibold text-[#641E2B] dark:text-[#D8A5AE] transition hover:bg-[#641E2B]/10"
                    >
                        {a.bouton2}
                    </a>
                </div>
                
            </div>

        </div>

        {/* BLOC 2 : Compétences techniques */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-primary dark:text-[#D8A5AE] text-center mb-10">
            {a.technicalSkills}
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;

              return (
                <div
                  key={group.title}
                  className="bg-surface border border-border rounded-2xl p-5 shadow-sm hover:border-primary transition-colors"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-primary dark:text-[#D8A5AE]">
                      <GroupIcon  size={21} />
                    </span>
                    
                    <h4 className="font-bold text-foreground">
                      {group.title}
                    </h4>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {group.skills.map(({ name, icon: Icon, color }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center gap-2 text-center"
                      >
                        <Icon size={30} style={{ color }} />
                        <span className="text-xs font-medium text-foreground">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        
        {/* BLOC 3 : Compétences personnelles, langues et intérêts */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">

        {/* Compétences personnelles */}
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-primary dark:text-[#D8A5AE] mb-5">
            {a.softSkillsTitle}
            </h3>

            <div className="flex flex-wrap gap-3">
            {a.softSkills.map((skill) => (
                <span
                key={skill}
                className="text-sm px-3 py-2 rounded-full bg-secondary/40 dark:bg-secondary/10 border border-border"
                >
                {skill}
                </span>
            ))}
            </div>
        </div>

        {/* Langues */}
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-primary dark:text-[#D8A5AE] mb-5">
            {a.languagesTitle}
            </h3>

            <ul className="space-y-4">
            {a.languages.map((lang) => (
                <li
                key={lang.name}
                className="flex justify-between gap-3 border-b border-border pb-3"
                >
                <span>{lang.name}</span>
                <span className="text-primary dark:text-[#D8A5AE] font-medium">
                    {lang.level}
                </span>
                </li>
            ))}
            </ul>
        </div>

        {/* Centres d'intérêt */}
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-primary dark:text-[#D8A5AE] mb-5">
            Centres d'intérêt
            </h3>

            <ul className="space-y-4">
            {[
                "Technologie",
                "Développement web",
                "Intelligence artificielle",
                "Lecture",
            ].map((interest) => (
                <li
                key={interest}
                className="flex items-center gap-3 border-b border-border pb-3 text-foreground"
                >
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                {interest}
                </li>
            ))}
            </ul>
        </div>
        </div>


        {/* BLOC 4 : Expériences et formations */}
        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* Expériences */}
          <div>
            <h3 className="text-2xl font-bold text-primary dark:text-[#D8A5AE] mb-8">
              {a.experiencesTitle}
            </h3>

            <div className="space-y-7">
              {a.experiences.map((exp) => (
                <div
                  key={exp.title}
                  className="relative border-l-2 border-primary pl-5 pb-2"
                >
                  <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary" />

                  <h4 className="font-bold text-foreground">
                    {exp.title}
                  </h4>

                  <p className="text-sm text-primary dark:text-[#D8A5AE] mt-1">
                    {exp.place} · {exp.date}
                  </p>

                  <p className="text-[#655B5D] dark:text-[#C8B9BC] mt-2 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Formations */}
          <div>
            <h3 className="text-2xl font-bold text-primary dark:text-[#D8A5AE] mb-8">
              {a.educationTitle}
            </h3>

            <div className="space-y-7">
              {a.education.map((edu) => (
                <div
                  key={edu.diploma}
                  className="relative border-l-2 border-primary pl-5 pb-2"
                >
                  <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary" />

                  <h4 className="font-bold text-foreground">
                    {edu.diploma}
                  </h4>

                  <p className="text-sm text-primary dark:text-[#D8A5AE] mt-1">
                    {edu.school} · {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
