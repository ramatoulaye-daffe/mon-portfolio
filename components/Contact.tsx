"use client";
import{ FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-20 px-6 text-white">
        <div className="max-w-4xl mx-auto">
            <p className="text-rose-400 mb-2 text-center">
                N'hésitez pas à me contacter pour toute question ou projet.
                Je suis toujours ouvert à de nouvelles opportunités et collaborations.
            </p>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-6 text-center">
                Contactez-moi
            </h2>
            <form className="mt-10 space-y-6">
                <input
                    type="text"
                    placeholder="Votre nom"
                    className="w-full rounded-lg bg-slate-800 p-4 outline-none"
                />
                <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full rounded-lg bg-slate-800 p-4 outline-none"
                />
                <textarea
                    placeholder="Votre message"
                    rows={5}
                    className="w-full rounded-lg bg-slate-800 p-4 outline-none"
                />
                <button
                    type="submit"
                    className="w-full rounded-lg py-3 font-semibold hover:bg-violet-700 transition-colors bg-gradient-to-r from-red-400 to-violet-500"
                >
                    Envoyer
                </button>
            </form>
        </div>
        <div className="flex justify-center items-center gap-8 mt-10">
            <a
                href="https://github.com/ramatoulayedaffe0308-cell"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center
                                text-white hover:text-white hover:bg-violet-600
                                transition-all duration-300"
            >
                <FaGithub size={30} />
            </a>

            <a
                href="https://www.linkedin.com/in/ramatoulaye-daffé-5472aa39a"
                target="_blank"
                rel="noopener noreferrer"
               className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center
                            text-white hover:text-white hover:bg-violet-600
                            transition-all duration-300"
            >
                <FaLinkedin size={30} />
            </a>

            <a
                href="mailto:ramatoulayedaffe0308@gmail.com"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center
                            text-white hover:text-white hover:bg-violet-600
                            transition-all duration-300"
            >
                <FaEnvelope size={30} />
            </a>
        </div>
    </section>
  );
}  