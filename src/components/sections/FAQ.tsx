"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Perde a garantia de fábrica?",
    answer: "Trabalhamos com os mesmos protocolos das montadoras. Em 99% dos casos, nosso software passa despercebido nas revisões convencionais. Para veículos em garantia, oferecemos o remapeamento via piggyback que pode ser removido facilmente."
  },
  {
    question: "É seguro para o motor?",
    answer: "Sim. Nossos mapas respeitam os limites de tolerância física dos componentes (turbina, bicos, câmbio). Não fazemos mapas 'no limite' para carros de uso diário, priorizamos a durabilidade e a segurança."
  },
  {
    question: "O remapeamento é reversível?",
    answer: "Totalmente reversível. Nós fazemos backup do mapa original do seu carro antes de qualquer alteração. Se quiser vender o carro ou voltar ao original, nós voltamos o software sem custo."
  },
  {
    question: "Quanto meu carro ganha de potência?",
    answer: "Depende muito do motor. Motores turbo de fábrica (TSI, THP, N20, B48) ganham em média de 25% a 40% a mais de potência só com software (Stage 1). Motores aspirados ganham menos, cerca de 5% a 10%."
  }
];

export function FAQ() {
  return (
    <section className="py-32 bg-bg-800">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
            Dúvidas <span className="text-red-primary">Frequentes</span>
          </h2>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <Accordion.Item 
              key={i} 
              value={`item-${i}`}
              className="glass-card rounded-xl overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-primary">
                  <span className="font-bold text-white text-lg group-hover:text-red-primary transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-surface border border-stroke flex items-center justify-center group-hover:bg-red-primary/10 group-hover:border-red-primary/30 transition-colors">
                    <ChevronDown className="w-4 h-4 text-text-mid group-hover:text-red-primary transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180" />
                  </div>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-text-mid bg-bg-900/50 data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                <div className="p-6 pt-0 leading-relaxed font-sans">
                  {faq.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>

      <style>{`
        @keyframes slideDown {
          from { height: 0 }
          to { height: var(--radix-accordion-content-height) }
        }
        @keyframes slideUp {
          from { height: var(--radix-accordion-content-height) }
          to { height: 0 }
        }
        .animate-slideDown {
          animation: slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1);
        }
        .animate-slideUp {
          animation: slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1);
        }
      `}</style>
    </section>
  );
}
