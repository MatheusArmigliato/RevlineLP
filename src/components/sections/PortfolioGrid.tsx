import Image from "next/image";

const items = [
  { id: 1, src: "/images/portfolio-1.jpg", alt: "BMW M4 Engine Bay", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "/images/portfolio-2.jpg", alt: "Exhaust Flames", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "/images/hero-car.jpg", alt: "Porsche GT3 RS", span: "md:col-span-1 md:row-span-2" },
  { id: 4, src: "/images/portfolio-2.jpg", alt: "Detail Shot", span: "md:col-span-1 md:row-span-1" },
];

export function PortfolioGrid() {
  return (
    <section className="py-32 bg-bg-900 border-t border-stroke">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
          Nossa <span className="text-red-primary">Garagem</span>
        </h2>
        <p className="text-text-mid max-w-2xl mx-auto text-lg">
          Projetos recentes que saíram mais fortes da nossa sede.
        </p>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {items.map((item) => (
            <div 
              key={item.id} 
              className={`relative rounded-xl overflow-hidden group ${item.span} bg-surface`}
            >
              <Image 
                src={item.src} 
                alt={item.alt} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-900 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="font-bold text-white uppercase tracking-wider">{item.alt}</p>
                <div className="w-8 h-1 bg-red-primary mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
