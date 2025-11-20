import { Sparkles } from "lucide-react";

export default function Bullets() {
  const items = [
    {
      title: "Estructura Modular",
      text: "La landing está organizada en secciones independientes (Hero, Features, Contact), manteniendo el código limpio, escalable y fácil de mantener. Siguiendo a V0",
    },
    {
      title: "Navegación Ligera",
      text: "React Router DOM se usa de forma minimalista para manejar rutas simples sin sobrecargar la aplicación, ideal para un sitio informativo.",
    },
    {
      title: "Rendimiento Optimizado",
      text: "No utiliza Zustand ni estado global, reduciendo el peso del bundle y mejorando la velocidad de carga desde el primer render. Solo utilizando useState cuando es necesario.",
    },
    {
      title: "Componentes Reutilizables",
      text: "Cada sección está construida con componentes reutilizables que aseguran consistencia visual y permiten actualizar el diseño con rapidez.",
    },
  ];

  return (
    <section className="w-full py-16 px-4 md:px-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
      <img
        src="/bullet.png"
        alt="bullet"
        className="rounded-2xl w-full object-cover h-80 md:h-full"
      />

      <div className="space-y-8">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-neutral-900" /> HIGHLIGHTS – Landing
          Page
        </h2>

        {items.map((item, i) => (
          <div key={i}>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.text}</p>
            {i !== items.length - 1 && (
              <div className="w-full h-px bg-gray-300 my-6" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
