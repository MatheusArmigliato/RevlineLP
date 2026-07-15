import { Search, MonitorDown, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    desc: "Leitura completa dos parâmetros originais, log de funcionamento e inspeção visual e via scanner.",
    icon: Search,
  },
  {
    number: "02",
    title: "Mapeamento no Dyno",
    desc: "Ajuste fino no dinamômetro. Alteramos avanço de ignição, pressão de turbo e injeção buscando a curva perfeita.",
    icon: MonitorDown,
  },
  {
    number: "03",
    title: "Entrega + Garantia",
    desc: "Teste prático na rua. Você sente a diferença na hora. Software 100% seguro com garantia Revline.",
    icon: ShieldCheck,
  },
];

export function HowItWorks() {
  return (
    <section className="py-32 bg-bg-900 border-y border-stroke relative">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
            Como <span className="text-red-primary">Funciona</span>
          </h2>
          <p className="text-text-mid max-w-2xl mx-auto text-lg">
            Um processo transparente e técnico para extrair o melhor do seu motor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
          
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-stroke to-transparent">
             <div className="absolute inset-0 bg-red-primary/50 blur-[2px] opacity-20"></div>
          </div>

          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-surface border border-stroke flex items-center justify-center mb-8 relative z-10 group shadow-xl">
                <div className="absolute inset-0 rounded-full border border-red-primary/0 group-hover:border-red-primary/50 group-hover:scale-110 transition-all duration-500"></div>
                <step.icon className="w-10 h-10 text-white" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-red-primary text-white font-mono font-bold flex items-center justify-center text-sm border-2 border-bg-900">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-4 tracking-tight">
                {step.title}
              </h3>
              
              <p className="text-text-mid font-sans leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
