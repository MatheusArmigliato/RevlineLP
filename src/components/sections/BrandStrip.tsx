export function BrandStrip() {
  const brands = [
    "VOLKSWAGEN", "BMW", "AUDI", "PORSCHE", "BOSCH", "SIEMENS", "MERCEDES"
  ];

  return (
    <div className="py-12 bg-bg-900 border-y border-stroke/50 overflow-hidden relative flex">
      {/* Gradients to hide edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-900 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-900 to-transparent z-10"></div>

      <div className="flex gap-16 md:gap-32 min-w-full animate-[marquee_20s_linear_infinite] whitespace-nowrap px-8">
        {brands.map((brand, i) => (
          <span key={i} className="font-display font-bold text-2xl md:text-4xl uppercase tracking-widest text-text-mid/30 hover:text-white transition-colors duration-300">
            {brand}
          </span>
        ))}
        {/* Duplicate for infinite loop */}
        {brands.map((brand, i) => (
          <span key={`dup-${i}`} className="font-display font-bold text-2xl md:text-4xl uppercase tracking-widest text-text-mid/30 hover:text-white transition-colors duration-300">
            {brand}
          </span>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
