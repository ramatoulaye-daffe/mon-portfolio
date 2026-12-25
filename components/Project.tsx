"use client";

import { useState } from "react";
import { useLanguage } from "@/context/languageContext";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ArrowRight, ExternalLink } from "lucide-react";

const GITHUB = "https://github.com/ramatoulaye-daffe";
const PAGES = "https://ramatoulaye-daffe.github.io";

// Même ordre que t.Projects.items
const projects = [
  { 
    id: 1,
    image: "/portfolio.png", 
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"], 
    github: GITHUB, 
    demo: "https://mon-portfolio-xi-sage.vercel.app/" 
 },
 { 
    id: 2, 
    image: "/project-default.png", 
    technologies: ["Java", "JDBC", "MySQL"], 
    github: GITHUB, 
    demo: "" 
},
{ 
    id: 3, 
    image: "/foody.png", 
    technologies: ["HTML", "CSS", "JavaScript"], 
    github: `${GITHUB}/Foody`, 
    demo: `${PAGES}/Foody/` 
},
{ 
    id: 4, 
    image: "/sunuShop.png", 
    technologies: ["HTML", "CSS", "JavaScript"], 
    github: `${GITHUB}/SunuShop-Fashion`, 
    demo: `${PAGES}/SunuShop-Fashion/index.html` 
},
{ 
    id: 5, 
    image: "/sunuSchool.png", 
    technologies: ["PHP", "CSS", "JavaScript"], 
    github: `${GITHUB}/SunuSchool`, 
    demo: "" 
},

];

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-lg bg-[#641E2B]/10 text-[#641E2B] hover:bg-[#641E2B] hover:text-white dark:bg-white/10 dark:text-[#F8F5F0] dark:hover:bg-[#8B2635] transition-colors";

export default function Projects() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  // On associe chaque texte à son projet AVANT de filtrer
  const allProjects = projects.map((project, index) => ({
    ...project,
    ...t.Projects.items[index],
  }));
  const visibleProjects = showAll ? allProjects : allProjects.filter((p) => p.demo);

  return (
    <section
      id="projets"
      className="bg-[#F8F5F0] dark:bg-[#21191C] text-[#282326] dark:text-[#F8F5F0] py-24 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-14">
          <span className="inline-block rounded-full bg-[#641E2B]/10 dark:bg-[#8B2635]/30 px-4 py-2 text-sm font-semibold text-[#641E2B] dark:text-[#D8A5AE] mb-4">
            {t.Projects.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#641E2B] dark:text-[#F8F5F0]">
            {t.Projects.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[#655B5D] dark:text-[#C8B9BC]">
            {t.Projects.intro}
          </p>
        </div>

        {/* Cartes */}
        <div className="flex flex-wrap justify-center gap-8">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex w-full flex-col overflow-hidden rounded-3xl border border-[#E8DDD5] dark:border-[#49373C] bg-white dark:bg-[#302428] shadow-sm transition hover:shadow-xl hover:border-[#641E2B] dark:hover:border-[#8B2635] md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#641E2B]/10 dark:bg-[#8B2635]/30 px-3 py-1 text-xs font-semibold text-[#641E2B] dark:text-[#D8A5AE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-sm leading-relaxed text-[#655B5D] dark:text-[#C8B9BC] mb-6">
                  {project.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#E8DDD5] dark:border-[#49373C] pt-5">
                     <a
                        href={project.demo || project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-[#641E2B] dark:text-[#D8A5AE] hover:text-[#B03A4C] dark:hover:text-white transition-colors"
                    >
                        {t.Projects.view}
                    </a>

                    <div className="flex gap-2">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub : ${project.title}`} className={iconButton}>
                        <FaGithub size={18} />
                        </a>
                        {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo : ${project.title}`} className={iconButton}>
                            <ExternalLink size={17} />
                        </a>
                        )}
                    </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Voir tout / voir moins */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="rounded-full bg-gradient-to-r from-[#641E2B] to-[#8B2635] px-8 py-4 font-semibold text-white transition hover:opacity-90"
          >
            {showAll ? t.Projects.viewLess : t.Projects.viewAll}
          </button>
        </div>
        
      </div>
    </section>
  );
}