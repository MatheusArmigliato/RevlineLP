import { Gauge, Settings, Flame, Droplet, Flag, Cpu } from "lucide-react";

const services = [
  {
    title: "Remap Stage 1",
    desc: "Aumento de potência e torque apenas via software, sem troca de peças mecânicas.",
    icon: Cpu,
  },
  {
    title: "Remap Stage 2",
    desc: "Mais performance com downpipe e filtro esportivo, ajustado milimetricamente.",
    icon: Settings,
  },
  {
    title: "Remap Stage 3",
    desc: "Projetos extremos com troca de turbina, bicos e bomba para o máximo rendimento.",
    icon: Gauge,
  },
  {
    title: "Dyno Tuning",
    desc: "Ajuste fino no dinamômetro para garantir a curva perfeita de potência.",
    icon: Gauge,
  },
  {
    title: "Preparação de Corrida",
    desc: "Setup completo para track days: suspensão, freios e motor trabalhando juntos.",
    icon: Flag,
  },
  {
    title: "Pops & Bangs",
    desc: "Ajuste no mapa de ignição para aquele som agressivo no escapamento.",
    icon: Flame,
  },
  {
    title: "Descarbonização",
    desc: "Limpeza química do motor, devolvendo a eficiência e resposta originais.",
    icon: Droplet,
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-32 bg-bg-900 relative">
      {/* Ghost text background */}
      <div className="absolute top-20 right-0 pointer-events-none opacity-[0.03] overflow-hidden w-full flex justify-end">
        <span className="text-[15vw] font-display font-bold leading-none uppercase">Performance</span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
            Nossos <span className="text-red-primary">Serviços</span>
          </h2>
          <p className="text-text-mid max-w-2xl text-lg">
            Da calibração de software aos projetos mais extremos. Nossa engenharia foca em resultados comprovados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="glass-card group p-8 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-14 h-14 rounded-full bg-surface border border-stroke flex items-center justify-center mb-6 group-hover:border-red-primary/50 transition-colors">
                <service.icon className="w-7 h-7 text-white group-hover:text-red-primary transition-colors" />
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-3 tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-text-mid font-sans leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
