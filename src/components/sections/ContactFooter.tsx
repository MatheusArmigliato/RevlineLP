import Image from "next/image";
import { MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
      className={className}
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
    </svg>
  );
}

export function ContactFooter() {
  return (
    <footer id="contato" className="relative bg-bg-900 pt-32 overflow-hidden border-t border-red-primary/20">
      {/* Background Car Image */}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-lighten">
        <Image 
          src="/images/hero-car.jpg" 
          alt="Dark Car" 
          fill 
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-900 via-bg-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Left: Info */}
          <div>
            <h2 className="font-display font-bold text-5xl md:text-6xl uppercase tracking-tighter text-white mb-6">
              VAMOS <span className="text-red-primary">ACELERAR?</span>
            </h2>
            <p className="text-text-mid text-lg max-w-md mb-8">
              Pronto para descobrir o verdadeiro potencial do seu carro? Fale com nossa equipe técnica pelo WhatsApp.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-full bg-red-primary/10 border border-red-primary/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-red-primary" />
                </div>
                <div>
                  <div className="font-bold uppercase tracking-widest text-xs text-text-mid">Nossa Oficina</div>
                  <div className="font-medium text-white">XXXX, 1000 - Amparo, SP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-card p-8 rounded-2xl bg-bg-900/80 backdrop-blur-xl border-t border-l border-white/5 shadow-2xl">
            <h3 className="text-2xl font-display font-bold text-white mb-6">SOLICITAR ORÇAMENTO</h3>
            <form className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="Seu Nome" 
                  className="w-full bg-surface border border-stroke rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-primary focus:ring-1 focus:ring-red-primary transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Modelo do Carro" 
                  className="w-full bg-surface border border-stroke rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-primary focus:ring-1 focus:ring-red-primary transition-all"
                />
                <input 
                  type="text" 
                  placeholder="Ano" 
                  className="w-full bg-surface border border-stroke rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-primary focus:ring-1 focus:ring-red-primary transition-all"
                />
              </div>
              <div>
                <input 
                  type="text" 
                  placeholder="WhatsApp" 
                  className="w-full bg-surface border border-stroke rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-primary focus:ring-1 focus:ring-red-primary transition-all"
                />
              </div>
              <Button className="w-full mt-4 flex justify-center gap-2" variant="primary">
                QUERO MEU ORÇAMENTO
                <MessageCircle className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-stroke/50 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 group">
            <span className="font-display font-bold text-xl tracking-tighter text-white">REV</span>
            <span className="font-display font-bold text-xl tracking-tighter text-red-primary">LINE</span>
          </div>
          
          <div className="text-text-mid text-sm">
            © {new Date().getFullYear()} Revline Performance. Todos os direitos reservados.
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-white hover:bg-red-primary transition-colors">
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-white hover:bg-red-primary transition-colors">
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
