import{Code2, Smartphone} from "lucide-react";

const services = [
    {
        icon: Code2,
        title: "Développement Web",
        description: "Création de sites web modernes et réactifs en utilisant les dernières technologies.",
        features: ["Sites vitrines", "Applications web"],
    },
    {
        icon: Smartphone,
        title : "Développement Mobile",
        description: "Conception d'applications mobiles performantes pour Android et iOS.",
        features: ["Applications natives", "Applications hybrides"],
    },
];

export default function Services() {
  return (
    <section id="services" className="min-h-screen bg-slate-950 text-white flex items-center py-24 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-rose-400 mb-2 text-center">Ce que je propose</p>
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-16 text-center">
          Mes services
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map(({ icon: Icon, title, description, features }) => (
            <div
              key={title}
              className="bg-slate-800/40 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500 to-violet-600 flex items-center justify-center mb-6">
                <Icon size={28} />
              </div>

              <h3 className="text-2xl font-semibold mb-3">{title}</h3>
              <p className="text-gray-300 mb-6">{description}</p>

              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-400 to-violet-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}