"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/languageContext";

// À personnaliser
const EMAIL = "ramatoulayedaffe0308@gmail.com";
const PHONE = "+221 77 122 90 13";
const ADDRESS = "Keur Ndiaye Lo, Dakar, Sénégal";
const FORM_URL = "https://formspree.io/f/myejlzyk";

const contacts = [
  { 
    text: EMAIL, 
    href: `mailto:${EMAIL}`, 
    Icon: Mail 
 },
 { 
    text: PHONE, 
    href: `tel:${PHONE.replace(/\s/g, "")}`, 
    Icon: Phone 
 },
 { 
    text: ADDRESS, 
    href: `map:${ADDRESS}`, 
    Icon: MapPin 
},
];

const socials = [
  { 
    label: "GitHub", 
    href: "https://github.com/ramatoulaye-daffe", 
    Icon: FaGithub 
 },
 { 
    label: "LinkedIn", 
    href: "https://www.linkedin.com/in/ramatoulaye-daffé-5472aa39a", 
    Icon: FaLinkedin 
 },
 { 
    label: "Email", 
    href: `mailto:${EMAIL}`, 
    Icon: FaEnvelope 
 },
];

const field =
  "w-full rounded-xl border border-[#E8DDD5] dark:border-[#49373C] bg-[#F8F5F0] dark:bg-[#21191C] px-5 py-4 text-base outline-none transition focus:border-[#641E2B] focus:ring-2 focus:ring-[#641E2B]/20 dark:focus:border-[#D8A5AE] dark:focus:ring-[#D8A5AE]/20";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="bg-[#F8F5F0] dark:bg-[#21191C] text-[#282326] dark:text-[#F8F5F0] py-20 md:py-24 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* En-tête centré */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-[#641E2B] dark:text-[#D8A5AE] mb-3">
            {t.Contact.description}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#641E2B] dark:text-[#F8F5F0]">
            {t.Contact.title}
          </h2>
          <div aria-hidden="true" className="w-20 h-1 bg-[#641E2B] dark:bg-[#8B2635] mx-auto mt-5 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
            {/* Formulaire */}
            <form
                action={FORM_URL}
                method="POST"
                className="space-y-5 rounded-2xl border border-[#E8DDD5] dark:border-[#49373C] bg-white dark:bg-[#302428] p-8 md:p-12 shadow-lg"
            >
                <p className="text-center leading-relaxed text-[#655B5D] dark:text-[#C8B9BC]">
                {t.Contact.intro}
                </p>

                <input type="text" name="name" required aria-label={t.Contact.name} placeholder={t.Contact.name} className={field} />
                <input type="email" name="email" required aria-label={t.Contact.email} placeholder={t.Contact.email} className={field} />
                <textarea name="message" required rows={8} aria-label={t.Contact.message} placeholder={t.Contact.message} className={field} />

                <button
                type="submit"
                className="w-full rounded-xl bg-[#641E2B] dark:bg-[#8B2635] py-4 font-semibold text-white transition hover:bg-[#4E1721] dark:hover:bg-[#A52F42] hover:shadow-lg"
                >
                {t.Contact.button}
                </button>
            </form>

            {/* Coordonnées en ligne */}
            <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm">
                {contacts.map(({ text, href, Icon }) => (
                <li key={text} className="flex items-center gap-2">
                        <span className="shrink-0 text-[#641E2B] dark:text-[#D8A5AE]">
                        <Icon size={18} aria-hidden="true" />
                        </span> 
                            {href ? (
                            <a href={href} className="break-all hover:text-[#641E2B] dark:hover:text-[#D8A5AE] transition-colors">
                        {text}
                    </a>
                    ) : (
                    <span>{text}</span>
                    )}
                </li>
                ))}
            </ul>

            {/* Réseaux sociaux */}
            <div className="mt-8 flex justify-center gap-4">
                {socials.map(({ label, href, Icon }) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#641E2B]/30 text-[#641E2B] dark:border-[#D8A5AE]/30 dark:text-[#D8A5AE] hover:bg-[#641E2B] hover:text-white dark:hover:bg-[#8B2635] dark:hover:text-white transition-colors"
                >
                    <Icon size={20} />
                </a>
                ))}
            </div>
            </div>
        </div>
    </section>
  );
}