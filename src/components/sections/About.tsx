import Image from "next/image";
import { ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section id="sobre" className="py-32 bg-bg-900 relative overflow-hidden border-t border-stroke">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="flex flex-col items-start gap-6 relative z-20">
            <div className="text-red-primary font-bold tracking-[0.2em] text-sm uppercase">
              O Especialista
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter text-white leading-[0.9] text-shadow-sm">
              CALIBRAÇÃO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-text-mid">DE PRECISÃO</span>
            </h2>
            
            <p className="text-text-mid text-lg max-w-md leading-relaxed">
              Projetos exclusivos, calibrados um a um. Combinamos engenharia de ponta, 
              leitura de dados em tempo real e paixão automotiva para entregar resultados 
              que você sente no primeiro toque do acelerador.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <Button className="group" variant="primary">
                VER PROJETOS
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button className="group" variant="ghost">
                SOBRE MIM
                <User className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Image Content — Concentric Rings centered, Messi shifted lower */}
          <div className="relative w-full min-h-[480px] flex flex-col items-center justify-center py-10">
            
            {/* Concentric Glowing Red Rings Background centered */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Outer Ring 1 */}
              <div className="w-[580px] h-[580px] rounded-full border border-red-primary/15 shadow-[0_0_120px_rgba(224,16,32,0.12)] absolute"></div>
              {/* Ring 2 */}
              <div className="w-[490px] h-[490px] rounded-full border border-red-glow/25 shadow-[0_0_80px_rgba(255,34,51,0.18)] absolute"></div>
              {/* Ring 3 */}
              <div className="w-[420px] h-[420px] rounded-full border border-red-primary/40 absolute"></div>
              {/* Radial red glow core */}
              <div className="w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(224,16,32,0.2)_0%,transparent_70%)] absolute"></div>
            </div>

            {/* Messi Portrait + Badge shifted downward */}
            <div className="flex flex-col items-center translate-y-12 lg:translate-y-20 relative z-10">
              {/* Messi Portrait Circular Core (Clean circular image without red border) */}
              <div className="relative w-[300px] sm:w-[350px] md:w-[380px] aspect-square rounded-full overflow-hidden shadow-[0_0_80px_rgba(224,16,32,0.4)]">
                <Image
                  src="/images/messi-mechanic.jpg"
                  alt="Messi Mecânico de Performance"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>

              {/* Floating Glass Badge Overlay */}
              <div className="mt-[-32px] relative z-20 glass-card px-8 py-5 rounded-2xl border border-red-primary/40 shadow-[0_0_40px_rgba(224,16,32,0.35)] backdrop-blur-xl text-center max-w-[340px]">
                <div className="text-red-primary font-mono font-bold tracking-widest text-xs uppercase mb-1">
                  Especialista em Remap
                </div>
                <div className="font-display font-bold text-white text-xl md:text-2xl uppercase tracking-tight">
                  MESSI MECÂNICO DE PERFORMANCE
                </div>
                <div className="text-text-mid text-xs font-mono uppercase tracking-wider mt-2">
                  Calibração Cirúrgica &amp; Telemetria
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
