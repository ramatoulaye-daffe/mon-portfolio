"use client";
import { useLanguage } from "@/context/languageContext";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

const projects = [
    {
        id: 1,
        image: "/portfolio.png",
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
        ],
        github: "https://github.com/ramatoulayedaffe0308-cell",
        demo: "http://localhost:3000/",
    },
    {
        id: 2,
        image: "/project-default.png",
        technologies: [
            "Java",
            "JDBC",
            "MySQL",
        ],
        github: "https://github.com/ramatoulayedaffe0308-cell",
        demo: "http://localhost:3000/",
    },
    {
        id: 3,
        image: "/greenTeranga.png",
        technologies: [
            "WordPress",
            "WooCommerce",
            "SQL",
        ],
        github: "https://github.com/ramatoulayedaffe0308-cell",
        demo: "https://dev-green-teranga.pantheonsite.io/",
    },
];

export default function Projects() {
    const { t } = useLanguage();
    return (
        <section id="projets" className="bg-slate-900 py-20 px-6 text-white"
        >
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-6 text-center">
                    {t.Projects.title}
                </h2>
                <p className="text-center text-gray-400 mb-12 text-rose-400">
                    {t.Projects.subtitle}
                </p>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className="
                                group
                                overflow-hidden
                                rounded-2xl
                                border
                                border-violet-500/20
                                bg-slate-900
                                transition
                                duration-300
                                hover:-translate-y-2
                                hover:shadow-xl
                                hover:shadow-violet-900/30
                            "
                        >
                            {/* Image */}
                            <div className="relative h-52 w-full overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={t.Projects.items[index].title}
                                    fill
                                    className="
                                        object-cover
                                        transition
                                        duration-500
                                        group-hover:scale-110
                                    "
                                />
                            </div>

                            {/* Contenu */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {t.Projects.items[index].title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {t.Projects.items[index].description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="
                                                rounded-full
                                                bg-violet-500/10
                                                px-3
                                                py-1
                                                text-xs
                                                text-violet-300
                                            "
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Boutons */}
                                <div className="flex gap-4">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        className="
                                            flex
                                            items-center
                                            gap-2
                                            text-gray-300
                                            hover:text-white
                                        "
                                    >
                                        <FaGithub size={18} />
                                            {t.Projects.github}
                                    </a>

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        className="
                                            flex
                                            items-center
                                            gap-2
                                            text-violet-400
                                            hover:text-violet-300
                                        "
                                    >
                                        <ExternalLink size={18}/>
                                            {t.Projects.demo}
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}