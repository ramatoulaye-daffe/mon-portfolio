"use client";

import { useLanguage } from "@/context/languageContext";
import{Code2, Smartphone} from "lucide-react";

const icons = [
    Code2,
    Smartphone,
];

export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="min-h-screen bg-slate-950 text-white flex items-center py-24 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-rose-400 mb-2 text-center">
          {t.Service.subtitle}
        </p>
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-16 text-center">
          {t.Service.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
           {t.Service.items.map((service, index) => {
              const Icon = icons[index];
                 return (
                    <div
                       key={service.title}
                           className="bg-slate-800/40 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-colors"
                    >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500 to-violet-600 flex items-center justify-center mb-6">
                       <Icon size={28} />
                    </div>

                    <h3 className="text-2xl font-semibold mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-400 to-violet-500" />
                            {feature}
                          </li>
                      ))}
                    </ul>
               </div>
             );
           })}
         </div>
       </div>
  </section>
);
}