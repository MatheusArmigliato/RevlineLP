import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "O carro virou outro. A resposta do acelerador está instantânea e o ganho de torque em baixa é absurdo.",
    name: "Rafael M.",
    car: "Golf GTI Mk7",
    gain: "+62cv / +9kgfm",
    rating: 5,
  },
  {
    quote: "Fiz o Stage 2 na minha M140i e o resultado no dyno foi impressionante. O mapa está muito liso, sem solavancos.",
    name: "Thiago S.",
    car: "BMW M140i",
    gain: "+85cv / +12kgfm",
    rating: 5,
  },
  {
    quote: "Atendimento de primeira, me explicaram tudo antes de mexer no carro. E o pops & bangs ficou no ponto certo.",
    name: "Lucas P.",
    car: "Audi A3 2.0 TFSI",
    gain: "+50cv / +7kgfm",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-32 bg-bg-800">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
              O Que <span className="text-red-primary">Dizem</span>
            </h2>
            <p className="text-text-mid max-w-xl text-lg">
              A satisfação dos nossos clientes é a nossa maior propaganda.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-stroke">
            <span className="font-mono font-bold text-white text-xl">4.9</span>
            <div className="flex gap-1 text-red-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-text-mid text-sm font-bold uppercase tracking-widest ml-2">Google Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-red-primary mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-white text-lg font-medium leading-relaxed mb-8 italic">
                  "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-stroke/50 pt-6">
                <div>
                  <div className="font-bold text-white mb-1">{t.name}</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-text-mid">{t.car}</div>
                </div>
                <div className="px-3 py-1 rounded bg-red-primary/10 text-red-primary font-mono font-bold text-sm">
                  {t.gain}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
