import { Cpu, Layers, Box, Zap } from "lucide-react";

export default function Stack() {
  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6 md:px-12 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">
            Stack Tecnológico Moderno
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            El proyecto está construido con React, TypeScript, TailwindCSS,
            Zustand y componentes reutilizables creados manualmente. Esta
            combinación me permitió estructurar un POS , con un estado
            global ligero y un diseño completamente personalizable sin depender
            de librerías UI externas. También aseguré un flujo de datos claro,
            evitando re-renders innecesarios y priorizando el rendimiento en
            cada vista.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center text-center p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <Cpu className="w-10 h-10 text-gray-900 mb-3" />
            <h3 className="font-semibold text-gray-900">React + TS</h3>
          </div>

          <div className="flex flex-col items-center text-center p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <Layers className="w-10 h-10 text-gray-900 mb-3" />
            <h3 className="font-semibold text-gray-800">TailwindCSS</h3>
          </div>

          <div className="flex flex-col items-center text-center p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <Box className="w-10 h-10text-gray-900 mb-3" />
            <h3 className="font-semibold text-gray-900">Zustand</h3>
          </div>

          <div className="flex flex-col items-center text-center p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <Zap className="w-10 h-10 text-gray-900 mb-3" />
            <h3 className="font-semibold text-gray-800">Alto Rendimiento</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
