import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Questios() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const faqs = [
    {
      question:
        "¿Cuál es la diferencia entre un taladro percutor y uno normal?",
      answer:
        "El taladro percutor incluye una función de golpeo que facilita perforar superficies duras como concreto o ladrillo, mientras que el taladro normal es ideal para madera, metal y tareas ligeras.",
    },
    {
      question: "¿Cada cuánto debo afilar mis herramientas de corte?",
      answer:
        "Depende del uso. Para un uso frecuente, se recomienda afilar herramientas como cinceles o machetes cada 2 a 4 semanas. Para uso ocasional, basta con revisar el filo cada pocos meses.",
    },
    {
      question:
        "¿Qué guantes debo usar para trabajar con herramientas pesadas?",
      answer:
        "Lo ideal es usar guantes de cuero reforzado o de alta resistencia, ya que protegen contra golpes, abrasiones y cortes mientras manipulas herramientas pesadas.",
    },
    {
      question:
        "¿Cómo debo almacenar herramientas eléctricas para prolongar su vida útil?",
      answer:
        "Guárdalas en un lugar seco, límpialas después de usar, evita enrollar los cables con demasiada tensión y procura usar estuches o cajas protectoras.",
    },
  ];
  return (
    <section className="container flex flex-col items-center justify-center gap-10 py-10  my-10">
      <h2 className="text-3xl  text-center text-white">
        Preguntas Frecuentes
      </h2>

      <div className="flex flex-col gap-8">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border container text-white rounded-xl p-4 bg-white/10 shadow-sm"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left text-lg font-medium"
            >
              {faq.question}
              <ChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {openIndex === index && (
              <p className="mt-3 max-w-2xl text-center text-white/75 text-sm leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
