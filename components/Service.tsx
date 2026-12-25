"use client";

import { useLanguage } from "@/context/languageContext";
import { Code2, Smartphone } from "lucide-react";

// Même ordre que les services dans les traductions (FR et EN)
const icons = [Code2, Smartphone];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="bg-[#F8F5F0] dark:bg-[#21191C] text-[#282326] dark:text-[#F8F5F0] py-20 md:py-24 px-6 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-12">
          <p className="text-[#641E2B] dark:text-[#D8A5AE] font-medium mb-3 tracking-widest uppercase text-sm">
            {t.Service.subtitle}
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#641E2B] dark:text-[#F8F5F0]">
            {t.Service.title}
          </h2>

          <div aria-hidden="true" className="w-20 h-1 bg-[#641E2B] dark:bg-[#8B2635] mx-auto mt-5 rounded-full" />
        </div>

        {/* Cartes de services */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.Service.items.map((service, index) => {
            const Icon = icons[index] ?? Code2;

            return (
              <article
                key={service.title}
                className="bg-white dark:bg-[#302428] border border-[#E8DDD5] dark:border-[#49373C] rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-[#641E2B] dark:hover:border-[#8B2635] transition-all duration-300"
              >
                {/* Icône + titre */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#641E2B] dark:bg-[#8B2635] text-white flex items-center justify-center">
                    <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[#655B5D] dark:text-[#C8B9BC] leading-relaxed">
                  {service.description}
                </p>

                {/* Fonctionnalités */}
                <ul className="space-y-3 mt-6 pt-6 border-t border-[#E8DDD5] dark:border-[#49373C]">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[#655B5D] dark:text-[#C8B9BC]"
                    >
                      <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#641E2B] dark:bg-[#D8A5AE] mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}