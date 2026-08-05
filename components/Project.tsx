"use client";

import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Portfolio personnel",
        description:
            "Un portfolio moderne développé avec Next.js pour présenter mes compétences et mes projets.",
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
        title: "Application de gestion",
        description:
            "Application console permettant de gérer des données avec une interface simple et intuitive.",
        image: "",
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
        title: "Green Teranga",
        description:
            "Une plateforme e-commerce avec catalogue produits, panier et paiement en ligne.",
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
    return (
        <section id="projets" className="bg-slate-900 py-20 px-6 text-white"
        >
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-6 text-center">
                    Mes Projets
                </h2>
                <p className="text-center text-gray-400 mb-12 text-rose-400">
                    Découvrez quelques projets réalisés avec différentes technologies.
                </p>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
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
                                    alt={project.title}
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
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {project.description}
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
                                        GitHub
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
                                        Démo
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