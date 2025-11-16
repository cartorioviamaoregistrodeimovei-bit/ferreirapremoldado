import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Quanto custa um muro pré-moldado?',
    answer: 'O valor varia conforme o tipo de muro (gradil ou placa cega), altura, extensão e características do terreno. Entre em contato para um orçamento personalizado gratuito.'
  },
  {
    question: 'Qual a durabilidade de um muro pré-moldado?',
    answer: 'Nossos muros são fabricados com concreto de alta resistência e têm durabilidade superior a 30 anos, com manutenção mínima necessária.'
  },
  {
    question: 'Quanto tempo leva a instalação?',
    answer: 'A instalação é rápida e eficiente. Em média, um muro residencial padrão pode ser instalado em 1 a 3 dias, dependendo da extensão e complexidade do projeto.'
  },
  {
    question: 'Vocês atendem qual região?',
    answer: 'Atendemos mais de 70 cidades em um raio de 200km de Porto Alegre, incluindo toda Região Metropolitana, Serra Gaúcha e Litoral Norte do RS.'
  },
  {
    question: 'É necessário algum preparo no terreno antes da instalação?',
    answer: 'Sim, o terreno precisa estar nivelado e limpo. Nossa equipe realiza visita técnica gratuita para avaliar as condições e orientar sobre possíveis preparações necessárias.'
  },
  {
    question: 'O orçamento é gratuito?',
    answer: 'Sim! Realizamos orçamento totalmente gratuito e sem compromisso. Nossa equipe agenda uma visita técnica para medições precisas e apresentação da melhor solução.'
  },
  {
    question: 'Qual a diferença entre gradil e placa cega?',
    answer: 'O gradil permite ventilação e visibilidade, ideal para frente de casas. A placa cega oferece privacidade total, perfeita para fundos e laterais. Ambos têm a mesma resistência estrutural.'
  },
  {
    question: 'Vocês fazem manutenção de muros antigos?',
    answer: 'Sim, realizamos manutenção, reparo e substituição de peças danificadas em muros pré-moldados de qualquer fabricante.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section className="py-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-gray-600">
            Tire suas dúvidas sobre muros pré-moldados
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-primary pr-4">{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-accent-green flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
