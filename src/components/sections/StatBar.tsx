"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Activity, Car, Wrench, ShieldCheck } from "lucide-react";

interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function CountUp({ end, suffix = "", prefix = "", duration = 2000 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export function StatBar() {
  const stats = [
    {
      icon: Activity,
      number: 180,
      prefix: "+",
      suffix: "cv",
      label: "Ganho Médio",
    },
    {
      icon: Car,
      number: 2000,
      prefix: "+",
      suffix: "",
      label: "Carros Mapeados",
    },
    {
      icon: Wrench,
      value: "Dyno Próprio",
      label: "Aferição Exata",
    },
    {
      icon: ShieldCheck,
      value: "Garantia Total",
      label: "Software 100% Seguro",
    },
  ];

  return (
    <section className="relative z-30 -mt-16 md:-mt-24 container mx-auto px-6">
      <div className="py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center text-center px-4">
            <div className="w-12 h-12 rounded-full bg-red-primary/10 flex items-center justify-center mb-4 text-red-primary">
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="font-mono text-2xl md:text-3xl font-bold text-white mb-1">
              {stat.number !== undefined ? (
                <CountUp end={stat.number} prefix={stat.prefix} suffix={stat.suffix} />
              ) : (
                stat.value
              )}
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-text-mid">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
